// PublicLayout.jsx — layout for public pages:
// glass navbar on top, footer + mobile bottom nav.
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import BottomNav from '../components/BottomNav.jsx';
import { useApp } from '../context/AppContext.jsx';
export default function PublicLayout() {
  const { toast } = useApp();
  return (<div className="pb-20 lg:pb-0"><Navbar/><Outlet/><Footer/><BottomNav/>
    {toast && <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-soft lg:bottom-6">{toast}</div>}
  </div>);
}
