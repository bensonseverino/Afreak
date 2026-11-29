// Loading block matching the final layout (DS v2: rounded like its target).
export default function Skeleton({ className = '', as: Comp = 'div', ...props }) {
  return <Comp className={`bg-card animate-pulse rounded-card ${className}`} aria-hidden="true" {...props} />;
}
