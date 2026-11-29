import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../ui/Icon';
import CmsImage from '../ui/CmsImage';

/**
 * Desktop Categories dropdown (§4.2).
 * Opens on hover (120ms intent) and on click/Enter/Space; closes on mouse
 * leave, Escape, outside click or route change. Arrow keys move between links.
 */
export default function CategoriesDropdown({ open, setOpen, categories = [] }) {
  const rootRef = useRef(null);
  const hoverTimer = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search, setOpen]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      const links = rootRef.current?.querySelectorAll('a[href]');
      if (!links?.length) return;
      event.preventDefault();
      const items = Array.from(links);
      const index = items.indexOf(document.activeElement);
      const next = event.key === 'ArrowDown'
        ? (index + 1) % items.length
        : (index <= 0 ? items.length - 1 : index - 1);
      items[next].focus();
    };
    const onOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
    };
  }, [open, setOpen]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const startHover = () => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(true), 120);
  };
  const endHover = () => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  const links = (Array.isArray(categories) ? categories : []).slice(0, 12);

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={startHover}
      onMouseLeave={endHover}
    >
      <button
        type="button"
        className="flex items-center gap-1 text-[14px] font-medium"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="categories-panel"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        Categories
        <Icon
          name="chevronDown"
          size={14}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          id="categories-panel"
          className="animate-dropdown-in absolute left-0 top-full z-[var(--z-header)] w-[min(720px,90vw)] rounded-tile border border-line bg-paper p-6 text-ink shadow-none"
        >
          <p className="mb-4 text-[13px] font-semibold text-graphite">Shop by category</p>
          {links.length ? (
            <ul className="grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
              {links.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(category.slug)}`}
                    className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-mist"
                  >
                    <CmsImage
                      image={category.image}
                      alt={category.name}
                      ratio="aspect-square"
                      sizes="56px"
                      className="h-14 w-14 shrink-0 rounded-card"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-[14px] font-medium">{category.name}</span>
                      {category.count > 0 && (
                        <span className="block text-[12px] text-graphite">
                          {category.count} {category.count === 1 ? 'product' : 'products'}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[14px] text-graphite">No categories yet.</p>
          )}
          <Link
            to="/shop"
            className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium link-underline"
          >
            View all products <Icon name="arrowRight" size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
