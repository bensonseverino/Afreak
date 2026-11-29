const SOCIALS = [
  ['instagram', 'Instagram'],
  ['facebook', 'Facebook'],
  ['youtube', 'YouTube'],
  ['x', 'X'],
  ['tiktok', 'TikTok'],
  ['pinterest', 'Pinterest'],
];

/** Small uppercase meta group: blurb, copyright, socials, phone, currency. */
export default function FooterMeta({ footer = {}, currency = 'KES' }) {
  const socialLinks = SOCIALS.filter(([key]) => {
    const value = footer.social?.[key];
    return typeof value === 'string' && value.trim().length > 0;
  });

  return (
    <div className="space-y-3 text-[11px] uppercase tracking-[0.06em] text-[#8A8A8A]">
      {footer.blurb && <p className="max-w-[440px] normal-case leading-relaxed">{footer.blurb}</p>}
      <p>{footer.copyright}</p>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {socialLinks.map(([key, label]) => (
          <a key={key} href={footer.social[key]} target="_blank" rel="noopener noreferrer" className="footer-link text-[11px] uppercase">
            {label}
          </a>
        ))}
        {footer.phone && (
          <a href={`tel:${String(footer.phone).replace(/[^\d+]/g, '')}`} className="footer-link text-[11px] uppercase">
            Call us {footer.phone}
          </a>
        )}
        {footer.showCurrency !== false && <span>{`${currency} (ENGLISH)`}</span>}
      </div>
    </div>
  );
}
