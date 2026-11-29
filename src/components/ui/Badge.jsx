/** Pill badge (Design System v2 §3.2). */
export default function Badge({ variant = 'new', tone, children, className = '' }) {
  const key = tone ?? variant;
  const variants = {
    default: 'bg-paper/90 text-ink border border-line',
    new: 'bg-paper/90 text-ink border border-line',
    sale: 'bg-ink text-paper',
    sold: 'bg-ink/85 text-paper',
  };

  return (
    <span
      className={`inline-flex items-center rounded-pill px-2.5 py-1 text-[11px] font-semibold leading-none ${variants[key] ?? variants.default} ${className}`}
    >
      {children}
    </span>
  );
}
