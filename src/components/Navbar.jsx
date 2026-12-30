// ============================================================
// Navbar.jsx — top glass header shown on public pages.
// Contains logo, main links, role switcher and Join button.
// ============================================================
import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

const links = [
  ['Explore Creators','/explore/creators'], ['Professionals','/explore/professionals'],
  ['Services','/services'], ['Campaigns','/campaigns'], ['How It Works','/how-it-works'],
];
export default function Navbar() {
  const { role, setRole } = useApp();
  return (
    <header className="glass sticky top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500 font-display text-lg font-extrabold text-white">C</span>
          <span className="font-display text-xl font-extrabold">Creator<span className="text-brand-500">Hub</span></span>
        </Link>
        {/* Desktop navigation links */}
        <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex">
          {links.map(([label,to])=>(
            <NavLink key={to} to={to} className={({isActive})=>isActive?'text-brand-600':'hover:text-brand-600'}>{label}</NavLink>))}
        </nav>
        <div className="flex items-center gap-2">
          {/* Role switcher — demo only, changes dashboard links */}
          <select aria-label="Switch role" value={role} onChange={e=>setRole(e.target.value)}
            className="hidden rounded-full border border-line bg-white px-3 py-2 text-sm font-semibold sm:block">
            <option value="creator">Creator</option><option value="professional">Professional</option>
            <option value="brand">Brand</option><option value="admin">Admin</option>
          </select>
          <Link to="/login" className="hidden font-semibold sm:block">Login</Link>
          {/* Phone view shows Login button; larger screens show Join Now */}
          <Link to="/login" className="btn px-5 py-2.5 text-sm sm:hidden">Login</Link>
          <Link to="/signup" className="btn hidden px-5 py-2.5 text-sm sm:inline-flex">Join Now</Link>
        </div>
      </div>
    </header>
  );
}
