/**
 * Homepage contract normaliser (design §8 & §10).
 *
 * The storefront prefers the v2 `/api/home` shape. While the CMS/API is being
 * deployed, an older v1 response is normalised into the same object so no
 * section ever sees `undefined`. New keys always fall back to `defaults.js`.
 *
 * This module is deliberately pure: `mapCards` is injected by `catalog.js` so
 * there is no circular import.
 */
import {
  DEFAULT_ANNOUNCEMENT,
  DEFAULT_BRAND,
  DEFAULT_COLLECTIONS,
  DEFAULT_CURRENCY,
  DEFAULT_FOOTER_V2,
  DEFAULT_HERO_SLIDES,
  DEFAULT_LISTING_PAGES,
  DEFAULT_NAV,
  DEFAULT_NEW_ARRIVALS,
  DEFAULT_NEWSLETTER,
  DEFAULT_PROMO_BANNER,
  DEFAULT_PRODUCT_PLACEHOLDER,
  DEFAULT_SHELL,
} from '../data/defaults';

/** Links removed by the redesign are never rendered, whatever the CMS says. */
export const REMOVED_PATH_PREFIXES = [
  '/blog',
  '/find-store',
  '/stores',
  '/lookbook',
  '/about',
  '/journal',
  '/sustainability',
  '/custom-print',
  '/size-guide',
];

export function isRemovedPath(url = '') {
  const path = String(url).trim().toLowerCase().split(/[?#]/)[0];
  return REMOVED_PATH_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

export function filterRemovedLinks(links = []) {
  return (Array.isArray(links) ? links : []).filter(
    (link) => link && !isRemovedPath(link.url ?? link.to ?? link.linkUrl ?? ''),
  );
}

function isObject(value) {
  return value != null && typeof value === 'object' && !Array.isArray(value);
}

function clamp(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

/**
 * Normalise a v2 hero slide (and accept a v1 slide with fewer fields).
 * A light-theme slide always keeps at least a 20% overlay for contrast (§11).
 */
export function normalizeHeroSlide(slide, mapImage) {
  if (!slide) return null;
  const textTheme = slide.textTheme === 'dark' ? 'dark' : 'light';
  const overlayPct = clamp(
    slide.overlayPct ?? 40,
    0,
    80,
    40,
  );
  return {
    id: slide.id,
    eyebrow: slide.eyebrow ?? null,
    title: slide.title ?? '',
    subtitle: slide.subtitle ?? null,
    ctaLabel: slide.ctaLabel ?? null,
    ctaUrl: slide.ctaUrl ?? null,
    overlayPct: textTheme === 'light' ? Math.max(20, overlayPct) : overlayPct,
    textTheme,
    image: mapImage(slide.image),
    mobileImage: mapImage(slide.mobileImage),
  };
}

export function normalizeCategory(category, mapImage) {
  if (!category) return null;
  return {
    slug: category.slug ?? '',
    name: category.name ?? '',
    count: Number(category.count ?? category.productCount ?? 0),
    image: mapImage(category.image),
  };
}

export function normalizeNav(nav) {
  const source = Array.isArray(nav) && nav.length ? nav : DEFAULT_NAV;
  return filterRemovedLinks(source)
    .filter((item) => isObject(item) && item.active !== false)
    .slice(0, 6)
    .map((item, index) => ({
      id: item.id ?? `link-${index}`,
      type: item.type === 'categories' ? 'categories' : 'link',
      label: item.label ?? 'Link',
      url: item.url ?? item.to ?? (item.type === 'categories' ? '/shop' : ''),
    }));
}

function normalizeFooter(footer, mapImage) {
  const base = { ...DEFAULT_FOOTER_V2 };
  if (!isObject(footer)) return { ...base, image: null };
  const columns = Array.isArray(footer.columns) && footer.columns.length
    ? filterRemovedLinks(
        footer.columns.map((column) => ({
          ...column,
          links: filterRemovedLinks(column.links ?? []),
        })),
      )
    : base.columns;
  return {
    ...base,
    ...footer,
    columns,
    social: { ...base.social, ...(footer.social ?? {}) },
    newsletter: { ...base.newsletter, ...(footer.newsletter ?? {}) },
    wordmark: {
      ...base.wordmark,
      ...(footer.wordmark ?? {}),
      image: mapImage(footer.wordmark?.image),
    },
    copyright: String(footer.copyright ?? base.copyright).replace(/\{year\}/g, String(new Date().getFullYear())),
    image: mapImage(footer.image),
  };
}

/**
 * Build the complete homepage object from either an API response or defaults.
 * `mapCards` converts API product cards into storefront products.
 */
export function normalizeHome(data, { mapImage, mapCards }) {
  const d = isObject(data) ? data : {};
  const v2 =
    Array.isArray(d.hero) ||
    isObject(d.newArrivals) ||
    isObject(d.announcement) ||
    Array.isArray(d.nav) ||
    isObject(d.promoBanner) ||
    isObject(d.collections);

  const brand = v2 && isObject(d.brand) ? { ...DEFAULT_BRAND, ...d.brand } : { ...DEFAULT_BRAND };
  const currency = v2 && isObject(d.currency)
    ? { ...DEFAULT_CURRENCY, ...d.currency }
    : { code: d.currency || DEFAULT_CURRENCY.code, locale: d.currencyLocale || DEFAULT_CURRENCY.locale };

  const heroSource = v2
    ? d.hero
    : (d.heroSlides ?? DEFAULT_HERO_SLIDES);
  const hero = (Array.isArray(heroSource) ? heroSource : [])
    .map((slide) => normalizeHeroSlide(slide, mapImage))
    .filter(Boolean)
    .slice(0, 5);

  const arrivalsSource = v2 ? d.newArrivals : { items: d.newArrivals };
  const newArrivals = {
    ...DEFAULT_NEW_ARRIVALS,
    ...(isObject(arrivalsSource) ? arrivalsSource : {}),
    items: mapCards(isObject(arrivalsSource) ? arrivalsSource.items : []),
  };
  newArrivals.limit = clamp(newArrivals.limit, 4, 12, 8);

  const collectionsSource = v2 && isObject(d.collections) ? d.collections : DEFAULT_COLLECTIONS;
  const collections = {
    ...DEFAULT_COLLECTIONS,
    ...collectionsSource,
    tiles: (Array.isArray(collectionsSource.tiles) ? collectionsSource.tiles : DEFAULT_COLLECTIONS.tiles)
      .map((tile, index) => ({
        ...tile,
        id: tile.id ?? index + 1,
        url: isRemovedPath(tile.url ?? '') ? '/shop' : (tile.url ?? '/shop'),
        buttonLabel: tile.buttonLabel ?? 'Shop Now',
        image: mapImage(tile.image),
      }))
      .filter((tile) => tile.active !== false)
      .slice(0, 12),
  };

  const promoBanner = {
    ...DEFAULT_PROMO_BANNER,
    ...(v2 && isObject(d.promoBanner) ? d.promoBanner : {}),
    image: mapImage(v2 ? d.promoBanner?.image : null),
  };
  const newsletter = {
    ...DEFAULT_NEWSLETTER,
    ...(v2 && isObject(d.newsletter) ? d.newsletter : {}),
    image: mapImage(v2 ? d.newsletter?.image : null),
  };

  const announcement = {
    ...DEFAULT_ANNOUNCEMENT,
    ...(v2 && isObject(d.announcement) ? d.announcement : {}),
  };

  // v2 API embeds the shell; v1 responses fall back to the documented nav.
  const shell = v2 && isObject(d.shell) ? d.shell : d;

  return {
    version: typeof d.version === 'number' ? d.version : null,
    isFallback: !v2,
    productPlaceholder: {
      ...DEFAULT_PRODUCT_PLACEHOLDER,
      ...(isObject(d.productPlaceholder) ? d.productPlaceholder : {}),
      image: mapImage(d.productPlaceholder?.image),
    },
    brand: {
      ...brand,
      logo: mapImage(brand.logo ?? brand.logoMediaId),
      logoLight: mapImage(brand.logoLight ?? brand.logoLightMediaId),
    },
    announcement,
    nav: normalizeNav(shell.nav ?? d.nav),
    categories: (Array.isArray(shell.categories ?? d.categories) ? (shell.categories ?? d.categories) : [])
      .map((category) => normalizeCategory(category, mapImage))
      .filter(Boolean),
    hero,
    newArrivals,
    promoBanner,
    collections,
    newsletter,
    footer: normalizeFooter(v2 ? d.footer : d.footer, mapImage),
    currency,
    // Legacy aliases let any component still reading v1 keys keep working.
    heroSlides: hero,
    featured: newArrivals.items,
    promoBar: { active: false, text: '' },
    shippingBanner: null,
    menuFeature: null,
    showcase: null,
    lookbook: [],
  };
}

/** Lightweight shell object shared by Navbar/Footer on every route. */
export function normalizeShell(data, { mapImage }) {
  const d = isObject(data) ? data : {};
  const brand = isObject(d.brand) ? { ...DEFAULT_BRAND, ...d.brand } : { ...DEFAULT_BRAND };
  return {
    ...DEFAULT_SHELL,
    version: typeof d.version === 'number' ? d.version : null,
    productPlaceholder: {
      ...DEFAULT_PRODUCT_PLACEHOLDER,
      ...(isObject(d.productPlaceholder) ? d.productPlaceholder : {}),
      image: mapImage(d.productPlaceholder?.image),
    },
    brand: {
      ...brand,
      logo: mapImage(brand.logo ?? brand.logoMediaId),
      logoLight: mapImage(brand.logoLight ?? brand.logoLightMediaId),
    },
    announcement: { ...DEFAULT_ANNOUNCEMENT, ...(isObject(d.announcement) ? d.announcement : {}) },
    nav: normalizeNav(d.nav),
    categories: (Array.isArray(d.categories) ? d.categories : [])
      .map((category) => normalizeCategory(category, mapImage))
      .filter(Boolean),
    footer: normalizeFooter(d.footer, mapImage),
    currency: isObject(d.currency) ? { ...DEFAULT_CURRENCY, ...d.currency } : { ...DEFAULT_CURRENCY },
    listingPages: {
      ...DEFAULT_LISTING_PAGES,
      ...(isObject(d.listingPages) ? d.listingPages : {}),
    },
  };
}
