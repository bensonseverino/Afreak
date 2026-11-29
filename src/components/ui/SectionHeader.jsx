import { Link } from 'react-router-dom';

/**
 * Section heading (Design System v2 §3.3).
 *
 * `title`/`subtitle`/`centered` power the new homepage sections. The legacy
 * `label` + `VIEW ALL` form is kept so any remaining section keeps working.
 */
export default function SectionHeader({
  label,
  title,
  subtitle,
  centered = false,
  href = '/shop',
  showViewAll = true,
  className = '',
  id,
}) {
  const heading = title ?? label;
  if (centered) {
    return (
      <div className={`text-center mb-8 md:mb-10 ${className}`}>
        <h2
          id={id}
          className="font-sans text-2xl md:text-[32px] font-semibold tracking-[-0.02em] text-ink"
        >
          {heading}
        </h2>
        {subtitle && (
          <p className="mt-2 mx-auto max-w-[560px] text-sm md:text-[15px] leading-relaxed text-graphite">
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={`flex items-end justify-between mb-8 ${className}`}>
      <span className="font-sans text-[14px] font-semibold text-ink">{heading}</span>
      {showViewAll && (
        <Link
          to={href}
          className="font-sans text-[13px] font-medium text-ink hover:text-graphite transition-colors link-underline"
        >
          VIEW ALL
        </Link>
      )}
    </div>
  );
}
