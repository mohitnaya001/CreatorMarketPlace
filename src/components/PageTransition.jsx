// ============================================================
// PageTransition.jsx — smooth effect when switching pages.
// Every new page fades in and slides up softly, and the
// page scrolls back to the top. Used inside both layouts,
// so the backend team does not need to touch this file.
// ============================================================
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

export default function PageTransition() {
  const { pathname } = useLocation();

  // Start every new page from the top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  // key={pathname} restarts the animation on every page change
  return (
    <div key={pathname} className="page-in">
      <Outlet />
    </div>
  );
}