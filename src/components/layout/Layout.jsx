import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import AnnouncementBar from './AnnouncementBar';
import { useShell } from '../../lib/catalog';

/**
 * App shell (§4.0). The announcement bar scrolls away; the header stays fixed.
 * On `/` the hero is full-bleed under the transparent header, so `main` has no
 * top padding there. Every other route keeps the header-height offset.
 */
export default function Layout() {
  const { pathname } = useLocation();
  const { shell } = useShell();
  const isHome = pathname === '/';

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <AnnouncementBar announcement={shell?.announcement} />
      <Navbar />
      <main className={isHome ? 'flex-1' : 'flex-1 pt-16 md:pt-[72px]'}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
