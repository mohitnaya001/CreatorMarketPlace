// ProfileCard.jsx — one creator / professional card.
// Used on Home, Explore pages and Shortlist page.
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { formatINR } from '../utils/validation.js';
import StatusBadge from './StatusBadge.jsx';

export default function ProfileCard({ profile }) {
  const { shortlist, toggleShortlist } = useApp();
  const saved = shortlist.includes(profile.id);
  return (
    <article className="card flex h-full flex-col overflow-hidden hover:-translate-y-1">
      {/* Profile photo with save (heart) button */}
      <div className="relative">
        <img src={profile.photo} alt={profile.name} loading="lazy" className="h-52 w-full object-cover"/>
        <button aria-label="Save to shortlist" onClick={()=>toggleShortlist(profile.id)}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow">
          <span className={saved?'text-brand-500':'text-gray-400'}>{saved?'♥':'♡'}</span>
        </button>
        <span className="chip absolute left-3 top-3 bg-white/90">{profile.type==='creator'?'Creator':'Professional'}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div><h3 className="text-lg font-bold">{profile.name} {profile.verified && <span className="text-brand-500" title="Verified">✓</span>}</h3>
          <p className="text-sm text-gray-500">{profile.role} · {profile.location}</p></div>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-brand-50 px-2.5 py-1 text-sm font-bold">★ {profile.rating}</span>
        </div>
        {/* Skill chips */}
        <div className="mt-3 flex flex-wrap gap-2">{profile.skills.map(s=><span key={s} className="chip">{s}</span>)}</div>
        <div className="mb-4 mt-4 flex items-center justify-between text-sm">
          <span className="text-gray-500">{profile.platform} {profile.followers!=='—' && '· '+profile.followers+' followers'}</span>
          <StatusBadge status={profile.availability}/>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <p className="leading-tight">
            <span className="text-lg font-extrabold">{formatINR(profile.rate)}</span>
            <span className="block text-xs text-gray-500">starting price</span>
          </p>
          <Link to={`/profile/${profile.id}`} className="btn shrink-0 whitespace-nowrap bg-gradient-to-r from-brand-400 to-brand-600 px-4 py-2.5 text-sm">
            View Profile
          </Link>
        </div>
      </div>
    </article>
  );
}