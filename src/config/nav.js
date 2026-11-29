/**
 * Storefront navigation defaults (homepage redesign §5).
 *
 * The header/menu read the CMS `home.nav` first; this file is the fallback and
 * the single place where the storefront's own link vocabulary lives. Links to
 * removed pages (Blog, Find Store, Lookbook, About, Journal, Sustainability,
 * Custom Print, Size Guide) are deliberately absent.
 */

export const primaryNav = [
  { label: 'Categories', to: '/shop', children: 'categories' },
  { label: 'Promotions', to: '/promotions' },
  { label: 'New', to: '/new' },
];

export const staticShopLinks = [
  { label: 'All products', to: '/shop' },
  { label: 'New arrivals', to: '/new' },
  { label: 'Promotions', to: '/promotions' },
];

export const secondaryNav = [
  { label: 'Orders', to: '/account/orders' },
  { label: 'Support', to: '/contact' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Shipping & Returns', to: '/shipping-returns' },
];

// Social links come from the CMS footer; no placeholder URLs in the menu.
export const menuSocials = [];

export const MENU_FEATURE_FALLBACK = {
  eyebrow: 'Shop the drop',
  title: 'New arrivals',
  url: '/new',
  image: null,
};

export const FREE_SHIPPING_THRESHOLD_CENTS = 1500000;

export function isNavActive(to, { pathname, search }) {
  if (!to) return false;
  const [path, query] = to.split('?');
  if (path !== '/' && pathname !== path && !pathname.startsWith(`${path}/`)) return false;
  if (!query) return path === '/' ? pathname === '/' : true;
  const current = new URLSearchParams(search);
  return query.split('&').every((part) => {
    const [key, value] = part.split('=');
    return current.get(key) === (value ?? '');
  });
}
