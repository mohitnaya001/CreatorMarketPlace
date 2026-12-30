// BottomNav.jsx — mobile bottom navigation (hidden on desktop).
import { NavLink } from 'react-router-dom';
const items = [['⌂','Home','/'],['◎','Explore','/explore/creators'],['▣','Campaigns','/campaigns'],['▤','Dashboard','/dashboard'],['◉','Profile','/dashboard/profile']];
export default function BottomNav() {
  return (
    <nav className="glass fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 lg:hidden">
      {items.map(([icon,label,to])=>(
        <NavLink key={to} to={to} className={({isActive})=>`flex flex-col items-center py-2 text-xs font-semibold ${isActive?'text-brand-600':'text-gray-500'}`}>
          <span className="text-lg leading-none">{icon}</span>{label}
        </NavLink>))}
    </nav>
  );
}
