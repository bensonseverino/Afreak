/**
 * First-run fallback content for the storefront.
 *
 * This is the ONLY place in the storefront allowed to carry hard-coded
 * homepage/hero/settings copy. Components read the API first and use these
 * values only when the API answered with empty data (a brand-new store).
 * When the API *errors*, sections show an error state instead — a broken CMS
 * must never look like working content. Fallbacks announce themselves on
 * `?debug=1` (Design System v2 / homepage redesign §10).
 */

/* --- v2 homepage defaults ------------------------------------------------ */

/** Default placement image for slots with no CMS media (overridable in /admin/homepage). */
export const DEFAULT_PRODUCT_PLACEHOLDER = {
  mediaId: null,
  image: null,
  alt: '',
};

export const DEFAULT_BRAND = {
  name: 'AFREAK',
  logo: null,
  logoLight: null,
};

export const DEFAULT_ANNOUNCEMENT = {
  active: true,
  text: 'New season coming soon! 10% off for newsletter subscribers',
  badge: 'New',
  linkLabel: '',
  linkUrl: '',
};

export const DEFAULT_NAV = [
  { id: 'categories', type: 'categories', label: 'Categories', active: true },
  { id: 'promotions', type: 'link', label: 'Promotions', url: '/promotions', active: true },
  { id: 'new', type: 'link', label: 'New', url: '/new', active: true },
];

export const DEFAULT_NEW_ARRIVALS = {
  title: 'New Arrivals',
  subtitle: 'Fresh drops, printed and ready to wear.',
  limit: 8,
  ctaLabel: 'See All',
  ctaUrl: '/new',
  items: [],
};

export const DEFAULT_PROMO_BANNER = {
  active: true,
  layout: 'image-left',
  theme: 'light',
  image: null,
  title: 'Find your perfect look in our latest sale',
  body: 'Limited-time prices on selected pieces.',
  kicker: 'Come and enjoy the sale!',
  bigText: '30%',
  ctaLabel: 'Shop the Sale',
  ctaUrl: '/promotions',
};

export const DEFAULT_COLLECTIONS = {
  title: 'Featured Collections',
  subtitle: 'Browse our collections and find the pieces that fit your style.',
  tiles: [
    { id: 1, label: 'Footwear', url: '/shop?category=footwear', buttonLabel: 'Shop Now', image: null },
    { id: 2, label: 'Jackets', url: '/shop?category=outerwear', buttonLabel: 'Shop Now', image: null },
    { id: 3, label: 'Accessories', url: '/shop?category=accessories', buttonLabel: 'Shop Now', image: null },
    { id: 4, label: 'Headwear', url: '/shop?category=accessories', buttonLabel: 'Shop Now', image: null },
    { id: 5, label: 'Bags', url: '/shop?category=accessories', buttonLabel: 'Shop Now', image: null },
    { id: 6, label: 'Bottoms', url: '/shop?category=pants', buttonLabel: 'Shop Now', image: null },
  ],
};

export const DEFAULT_NEWSLETTER = {
  showBand: true,
  title: 'Sign Up to Our Newsletter',
  subtitle: 'Get the latest drops and exclusive offers straight to your inbox.',
  placeholder: 'Enter your email',
  buttonLabel: 'Submit',
  successMessage: 'Thanks for subscribing!',
  image: null,
};

export const DEFAULT_FOOTER_V2 = {
  blurb:
    'Custom-printed streetwear built on bold graphics, quality blanks and future-ready essentials.',
  columns: [
    { id: 'cat', title: 'Categories', type: 'categories' },
    {
      id: 'care',
      title: 'Customer Care',
      type: 'links',
      links: [
        { label: 'FAQ', url: '/faq' },
        { label: 'Shipping', url: '/shipping-returns#shipping' },
        { label: 'Order Status', url: '/account/orders' },
        { label: 'Returns & Exchanges', url: '/shipping-returns#returns' },
      ],
    },
    {
      id: 'company',
      title: 'Company',
      type: 'links',
      links: [
        { label: 'Privacy Policy', url: '/privacy' },
        { label: 'Support', url: '/contact' },
        { label: 'Terms & Conditions', url: '/terms' },
      ],
    },
  ],
  social: { facebook: '', instagram: '', youtube: '', x: '', tiktok: '', pinterest: '' },
  phone: '',
  copyright: '© {year} Afreak. All rights reserved.',
  showCurrency: true,
  newsletter: {
    headline: 'Stay up to date with our new arrivals, trends and promotions.',
    placeholder: 'Email address',
    consentLabel: 'I agree to the {privacy}',
    consentRequired: true,
    successMessage: 'Thanks for subscribing!',
  },
  wordmark: { source: 'text', text: 'Afreak', mediaId: null, image: null, crop: 0.16 },
};

export const DEFAULT_CURRENCY = { code: 'KES', locale: 'en-KE' };

export const DEFAULT_LISTING_PAGES = {
  new: { title: 'New Arrivals', subtitle: '' },
  promotions: { title: 'Promotions', subtitle: '' },
};

export const DEFAULT_SHELL = {
  version: null,
  productPlaceholder: DEFAULT_PRODUCT_PLACEHOLDER,
  brand: DEFAULT_BRAND,
  announcement: DEFAULT_ANNOUNCEMENT,
  nav: DEFAULT_NAV,
  categories: [],
  footer: DEFAULT_FOOTER_V2,
  currency: DEFAULT_CURRENCY,
};

/* --- Legacy defaults (kept for the pre-v2 API and untouched flows) ------- */

export const DEFAULT_HERO_SLIDES = [
  {
    id: 'default-1',
    eyebrow: 'NEW COLLECTION SS26',
    title: 'Designed for the undefined.',
    subtitle: 'Minimal design. Maximum impact. Built for the present. Worn into the future.',
    ctaLabel: 'Shop Now',
    ctaUrl: '/shop',
    image: null,
    overlayPct: 40,
    textTheme: 'light',
  },
  {
    id: 'default-2',
    eyebrow: 'SPRING SUMMER 2026',
    title: 'Crafted for the unbound.',
    subtitle: 'Precision tailoring meets street sensibility. Every stitch tells a story.',
    ctaLabel: 'Shop Now',
    ctaUrl: '/shop',
    image: null,
    overlayPct: 40,
    textTheme: 'light',
  },
  {
    id: 'default-3',
    eyebrow: 'LIMITED EDITION DROP',
    title: 'Defined by the unseen.',
    subtitle: 'Exclusive pieces for those who define their own path. Limited quantities.',
    ctaLabel: 'Shop Now',
    ctaUrl: '/shop',
    image: null,
    overlayPct: 40,
    textTheme: 'light',
  },
];

export const DEFAULT_SHOWCASE = {
  name: 'UTILITY HOODIE',
  slug: 'utility-hoodie',
  price: 17400,
  description:
    'The Utility Hoodie is engineered for daily performance. Water-resistant shell, multiple utility pockets, and adjustable hem for a customizable fit.',
  features: [
    { icon: 'drop', title: 'WATER RESISTANT' },
    { icon: 'pocket', title: 'MULTI POCKETS' },
    { icon: 'focusCorners', title: 'ADJUSTABLE FIT' },
  ],
  image: null,
};

export const DEFAULT_SHIPPING_BANNER = {
  title: 'Free shipping worldwide',
  subtitle: 'On all orders over KES 15,000',
  ctaLabel: 'Shop now',
  ctaUrl: '/shop',
};

export const DEFAULT_FOOTER = DEFAULT_FOOTER_V2;
export const DEFAULT_MENU_FEATURE = {
  eyebrow: 'New collection SS26',
  title: 'Shop the drop',
  url: '/shop?new=1',
  image: null,
};
export const DEFAULT_STORE = {
  name: 'AFREAK',
  email: '',
  social: { instagram: '', tiktok: '', x: '', youtube: '', pinterest: '' },
};
export const DEFAULT_SHIPPING_RULES = {
  thresholdCents: 1500000,
  flatCents: 50000,
  expressCents: 150000,
};
