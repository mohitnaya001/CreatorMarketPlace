// PublicLayout.jsx — layout for public pages:
// glass navbar on top and footer. No bottom navbar on phone;
// all links open from the top menu button.
import Navbar from '../components/Navbar.jsx';
import PageTransition from '../components/PageTransition.jsx';
import Footer from '../components/Footer.jsx';
import { useApp } from '../context/AppContext.jsx';
export default function PublicLayout() {
  const { toast } = useApp();
  return (<div><Navbar/><PageTransition/><Footer/>
    {toast && <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-soft">{toast}</div>}
  </div>);
}