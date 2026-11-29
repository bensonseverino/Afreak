import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import { useShell } from '../../lib/catalog';
import { DEFAULT_FOOTER_V2 } from '../../data/defaults';
import { isRemovedPath } from '../../lib/homeData';

const SOCIALS = [
  { key: 'facebook', label: 'Facebook', icon: 'facebook' },
  { key: 'instagram', label: 'Instagram', icon: 'instagram' },
  { key: 'youtube', label: 'YouTube', icon: 'youtube' },
  { key: 'x', label: 'X', icon: 'x' },
  { key: 'tiktok', label: 'TikTok', icon: 'tiktok' },
  { key: 'pinterest', label: 'Pinterest', icon: 'pinterest' },
];

function FooterLink({ link }) {
  if (!link?.label || isRemovedPath(link.url ?? '')) return null;
  if (/^https?:\/\//i.test(link.url)) {
    return (
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[13px] text-paper/65 transition-colors hover:text-paper"
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link
      to={link.url}
      className="text-[13px] text-paper/65 transition-colors hover:text-paper"
    >
      {link.label}
    </Link>
  );
}

/** Black footer (§4.8). All columns, socials, phone and blurb are CMS-driven. */
export default function Footer() {
  const { shell } = useShell();
  const footer = {
    ...DEFAULT_FOOTER_V2,
    ...(shell?.footer ?? {}),
    copyright: String(shell?.footer?.copyright ?? DEFAULT_FOOTER_V2.copyright)
      .replace(/\{year\}/g, String(new Date().getFullYear())),
  };
  const storeName = shell?.brand?.name || 'AFREAK';
  const categories = shell?.categories ?? [];
  const columns = Array.isArray(footer.columns) && footer.columns.length
    ? footer.columns
    : DEFAULT_FOOTER_V2.columns;

  const socials = SOCIALS.filter((item) => {
    const url = footer.social?.[item.key];
    return typeof url === 'string' && url.trim().length > 0;
  });

  return (
    <footer className="bg-ink text-paper on-dark" role="contentinfo">
      <div className="mx-auto max-w-content px-5 pb-8 pt-16 md:px-8">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand block */}
          <div className="col-span-2 lg:col-span-4">
            <Link to="/" className="inline-block text-[24px] font-bold tracking-[-0.02em]" aria-label={`${storeName} Home`}>
              {shell?.brand?.logoLight?.url ? (
                <img src={shell.brand.logoLight.url} alt={storeName} className="h-8 w-auto object-contain" />
              ) : (
                storeName
              )}
            </Link>
            <p className="mt-4 max-w-[320px] text-[13px] leading-relaxed text-white/60 md:text-[14px]">
              {footer.blurb}
            </p>
          </div>

          {/* Link columns */}
          {columns.map((column) => (
            <nav key={column.id ?? column.title} aria-label={column.title} className="lg:col-span-2">
              <h4 className="mb-4 text-[13px] font-semibold text-paper">{column.title}</h4>
              <ul className="space-y-3">
                {column.type === 'categories'
                  ? categories.slice(0, 8).map((category) => (
                      <li key={category.slug}>
                        <Link
                          to={`/shop?category=${encodeURIComponent(category.slug)}`}
                          className="text-[13px] text-paper/65 transition-colors hover:text-paper"
                        >
                          {category.name}
                        </Link>
                      </li>
                    ))
                  : (Array.isArray(column.links) ? column.links : []).map((link, index) => (
                      <li key={`${link.label}-${index}`}>
                        <FooterLink link={link} />
                      </li>
                    ))}
              </ul>
            </nav>
          ))}

          {/* Socials */}
          <div className="col-span-2 flex items-start gap-2 lg:col-span-2 lg:justify-end">
            {socials.map((item) => (
              <a
                key={item.key}
                href={footer.social[item.key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="flex h-10 w-10 items-center justify-center rounded-pill border border-white/20 text-white/70 transition-colors hover:bg-white/10 hover:text-paper"
              >
                <Icon name={item.icon} size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[12px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>{footer.copyright}</p>
          {footer.phone && (
            <a href={`tel:${String(footer.phone).replace(/[^\d+]/g, '')}`} className="hover:text-paper">
              Call us {footer.phone}
            </a>
          )}
          <span className="md:text-right">{footer.showCurrency === false ? '' : `${shell?.currency?.code || 'KES'} (English)`}</span>
        </div>
      </div>
    </footer>
  );
}
