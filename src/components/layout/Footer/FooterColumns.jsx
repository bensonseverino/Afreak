import { Link } from 'react-router-dom';
import { isRemovedPath } from '../../../lib/homeData';

function FooterLink({ link }) {
  if (!link?.label || isRemovedPath(link.url ?? '')) return null;
  if (/^https?:\/\//i.test(link.url)) {
    return (
      <a href={link.url} target="_blank" rel="noopener noreferrer" className="footer-link">
        {link.label}
      </a>
    );
  }
  return <Link to={link.url} className="footer-link">{link.label}</Link>;
}

/** CMS-driven link columns on the right (spec §2.3). */
export default function FooterColumns({ columns = [], categories = [] }) {
  const visible = (Array.isArray(columns) ? columns : []).slice(0, 4);
  if (!visible.length) return null;
  const cols = visible.length === 2 ? 2 : visible.length === 4 ? 4 : 3;
  // Static classes so Tailwind can see them at build time.
  const colsClass = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4' }[cols];

  return (
    <nav aria-label="Footer" className={`grid grid-cols-2 gap-x-10 gap-y-10 ${colsClass}`}>
      {visible.map((column) => (
        <section key={column.id ?? column.title}>
          <h3 className="footer-col-title">{column.title}</h3>
          <ul className="mt-4 space-y-2.5">
            {column.type === 'categories'
              ? categories.slice(0, 8).map((category) => (
                  <li key={category.slug}>
                    <Link className="footer-link" to={`/shop?category=${encodeURIComponent(category.slug)}`}>
                      {category.name}
                    </Link>
                  </li>
                ))
              : (Array.isArray(column.links) ? column.links : []).map((link, index) => (
                  <li key={`${link.label}-${index}`}><FooterLink link={link} /></li>
                ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}
