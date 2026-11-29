import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import Icon from '../ui/Icon';
import HamburgerButton from './HamburgerButton';
import CategoriesDropdown from './CategoriesDropdown';
import SearchOverlay from './SearchOverlay';
import CurrencySwitcher from './CurrencySwitcher';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { useIsSignedIn } from '../../hooks/useCustomer';
import { prefetchMenuData } from '../../hooks/useMenuData';
import { useShell } from '../../lib/catalog';
import { isRemovedPath } from '../../lib/homeData';
import brandLogoAsset from '../../assets/afreak-logo.svg';

/**
 * Global header (§4.2). Transparent over the hero on `/`, solid everywhere
 * else and whenever the page is scrolled >40px or an overlay is open.
 */
export default function Navbar() {
  const location = useLocation();
  const { count, openDrawer } = useCart();
  const { menuOpen, openMenu, menuTriggerRef } = useUI();
  const queryClient = useQueryClient();
  const { shell } = useShell();
  const signedIn = useIsSignedIn();

  const [isScrolled, setIsScrolled] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [announcementDismissed, setAnnouncementDismissed] = useState(() => {
    try {
      const until = Number(window.localStorage.getItem('afreak.announcement.dismissedUntil'));
      return Number.isFinite(until) && until > Date.now();
    } catch {
      return false;
    }
  });

  const brand = shell?.brand ?? {};
  const storeName = brand.name || 'AFREAK';
  const nav = (Array.isArray(shell?.nav) ? shell.nav : []).filter(
    (item) => item.active !== false && !isRemovedPath(item.url ?? ''),
  );
  const categories = shell?.categories ?? [];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onDismiss = () => setAnnouncementDismissed(true);
    window.addEventListener('afreak:announcement-dismissed', onDismiss);
    return () => window.removeEventListener('afreak:announcement-dismissed', onDismiss);
  }, []);

  // `/` opens search anywhere except inside a text field.
  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) return;
      event.preventDefault();
      setSearchOpen(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Warm the hamburger menu's categories on first idle (below lg only).
  useEffect(() => {
    if (!window.matchMedia('(max-width: 1023.98px)').matches) return undefined;
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => prefetchMenuData(queryClient));
      return () => window.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => prefetchMenuData(queryClient), 1200);
    return () => window.clearTimeout(timer);
  }, [queryClient]);

  const isHomePage = location.pathname === '/';
  const overlay = isHomePage && !isScrolled && !categoriesOpen && !searchOpen;
  const solid = !overlay;
  const logo = overlay ? (brand.logoLight ?? null) : (brand.logo ?? null);
  // CMS logo wins; otherwise use the supplied AFREAK wordmark. Invert the
  // black mark only when it sits on the transparent dark hero.
  const logoSrc = logo?.url || brandLogoAsset;
  const invertLogo = overlay && !logo?.url;
  const announcementVisible =
    shell?.announcement?.active !== false &&
    Boolean(shell?.announcement?.text) &&
    !announcementDismissed;
  const headerTop = isScrolled || !announcementVisible ? 0 : 36;

  return (
    <>
      <header
        className={`fixed inset-x-0 z-[var(--z-header)] transition-[top,background-color,color] duration-200 ${
          solid
            ? 'border-b border-line bg-paper text-ink'
            : 'bg-gradient-to-b from-black/40 to-transparent text-paper on-dark'
        }`}
        style={{ top: headerTop, paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="relative mx-auto grid h-16 max-w-content grid-cols-3 items-center gap-3 px-5 md:h-[72px] md:px-8 lg:flex lg:justify-between">
          {/* Left: hamburger (<lg) or wordmark + nav (>=lg) */}
          <div className="flex min-w-0 items-center gap-8 justify-self-start lg:flex-1">
            <HamburgerButton ref={menuTriggerRef} open={menuOpen} onClick={openMenu} />
            <Link
              to="/"
              className="hidden items-center lg:inline-flex"
              aria-label={`${storeName} Home`}
            >
              <img
                src={logoSrc}
                alt={storeName}
                className={`object-contain ${invertLogo ? 'invert' : ''}`}
                style={{ height: 28, width: 'auto' }}
              />
            </Link>

            <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
              {nav.map((item) =>
                item.type === 'categories' ? (
                  <CategoriesDropdown
                    key={item.id}
                    open={categoriesOpen}
                    setOpen={setCategoriesOpen}
                    categories={categories}
                  />
                ) : (
                  <Link
                    key={item.id}
                    to={item.url || '/shop'}
                    className="text-[14px] font-medium transition-opacity hover:opacity-70"
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>
          </div>

          {/* Centre: wordmark on mobile/tablet (its own equal grid column) */}
          <Link
            to="/"
            className="justify-self-center lg:hidden"
            aria-label={`${storeName} Home`}
          >
            <img
              src={logoSrc}
              alt={storeName}
              className={`object-contain ${invertLogo ? 'invert' : ''}`}
              style={{ height: 28, width: 'auto' }}
            />
          </Link>

          {/* Right: currency, search (tablet+), cart, account */}
          <div className="flex items-center gap-1 justify-self-end md:gap-3 lg:flex-1 lg:justify-end">
            <CurrencySwitcher />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-11 items-center gap-2 px-2 text-[14px] font-medium transition-opacity hover:opacity-70 sm:flex"
              aria-label="Open search"
            >
              <Icon name="search" size={20} />
              <span className="hidden xl:inline">Search</span>
            </button>
            <button
              type="button"
              onClick={openDrawer}
              className="flex h-11 items-center gap-2 px-1 text-[14px] font-medium transition-opacity hover:opacity-70 md:px-2"
              aria-label={count > 0 ? `Open shopping bag, ${count} items` : 'Open shopping bag'}
            >
              <Icon name="bag" size={20} />
              {/* Mobile: icon only, with a count beside it once an item is added. */}
              {count > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-pill bg-ink px-1 text-[10px] font-bold tabular-nums text-paper md:hidden">
                  {count > 99 ? '99+' : count}
                </span>
              )}
              <span className="hidden text-[14px] tabular-nums md:inline">
                Cart{count > 0 ? ` (${count})` : ''}
              </span>
            </button>
            <Link
              to={signedIn ? '/account' : '/account/login'}
              className="hidden h-11 items-center gap-2 px-2 text-[14px] font-medium transition-opacity hover:opacity-70 md:flex"
            >
              <Icon name="user" size={20} />
              <span>{signedIn ? 'Account' : 'Login'}</span>
            </Link>
          </div>
        </div>
      </header>

      {searchOpen && <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />}
    </>
  );
}
