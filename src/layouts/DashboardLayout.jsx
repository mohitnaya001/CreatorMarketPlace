// ============================================================
// DashboardLayout.jsx — sidebar layout shared by Creator,
// Brand and Admin dashboards. Links change by "type" prop.
// On mobile the sidebar becomes a top scroll menu.
// ============================================================
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

const menus = {
  creator: [['Overview','/dashboard'],['My Profile','/dashboard/profile'],['Portfolio & Services','/dashboard/portfolio'],['Applications','/dashboard/applications']],
  brand: [['Overview','/brand'],['My Projects','/brand/projects'],['Shortlist','/brand/shortlist'],['Post a Project','/post-project']],
  admin: [['Dashboard','/admin'],['Users','/admin/users'],['Manage','/admin/manage']],
};
const titles = { creator:'Creator Dashboard', brand:'Brand Dashboard', admin:'Admin Panel' };
export default function DashboardLayout({ type }) {
  const { toast } = useApp();
  return (
    <div className="min-h-screen bg-brand-50/60 lg:flex">
      {/* Sidebar (desktop) / top menu (mobile) */}
      <aside className="border-b border-line bg-white p-4 lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:border-b-0 lg:border-r lg:p-6">
        <Link to="/" className="font-display text-xl font-extrabold">Creator<span className="text-brand-500">Hub</span></Link>
        <p className="mt-1 text-sm font-semibold text-gray-500">{titles[type]}</p>
        <nav className="no-scrollbar mt-4 flex gap-2 overflow-x-auto lg:mt-8 lg:flex-col">
          {menus[type].map(([label,to])=>(
            <NavLink key={to} to={to} end={to==='/dashboard'||to==='/brand'||to==='/admin'}
              className={({isActive})=>`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold lg:rounded-2xl ${isActive?'bg-brand-500 text-white':'bg-brand-50 hover:bg-brand-100'}`}>{label}</NavLink>))}
          <Link to="/" className="whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold text-gray-500 lg:rounded-2xl">← Back to Website</Link>
          <Link to="/login" className="whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold text-brand-600 hover:bg-brand-50 lg:rounded-2xl">Logout</Link>
        </nav>
      </aside>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6"><Outlet/></main>
      {toast && <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-soft">{toast}</div>}
    </div>
  );
}
