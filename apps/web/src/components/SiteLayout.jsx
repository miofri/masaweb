import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';

import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';

const pageTitles = {
  '/': 'Home',
  '/team': 'Team',
  '/projects': 'Projects',
};

/**
 * Shared site chrome. Outlet renders the currently matched page.
 * On normal SPA navigation, focus the new main region for keyboard users.
 * Preserve browser back/forward scroll behaviour as much as possible.
 */
export default function SiteLayout() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    const normalizedPath = pathname.replace(/\/+$/, '') || '/';
    const pageTitle = pageTitles[normalizedPath] ?? 'Page not found';
    document.title = `${pageTitle} — Metropolia Space Association`;

    if (previousPath.current !== pathname) {
      if (navigationType !== 'POP') {
        window.scrollTo(0, 0);
      }

      mainRef.current?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname, navigationType]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" ref={mainRef} tabIndex={-1} className="main-content">
        <Outlet />
      </main>

      <SiteFooter />
    </div>
  );
}
