// CampaignCard.jsx — one project / campaign card.
import { Link } from 'react-router-dom';
import { formatINR } from '../utils/validation.js';
import StatusBadge from './StatusBadge.jsx';
export default function CampaignCard({ campaign }) {
  return (
    <article className="card p-6 hover:-translate-y-1">
      <div className="flex items-center justify-between"><span className="chip">{campaign.type}</span><StatusBadge status={campaign.status}/></div>
      <h3 className="mt-4 text-xl font-bold">{campaign.title}</h3>
      <p className="mt-1 text-sm text-gray-500">{campaign.brand} · {campaign.platform} · {campaign.location}</p>
      <p className="mt-3 line-clamp-2 text-sm text-gray-600">{campaign.desc}</p>
      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <p className="font-extrabold">{formatINR(campaign.budget)} <span className="text-sm font-normal text-gray-500">budget</span></p>
        <Link to={`/campaigns/${campaign.id}`} className="btn px-5 py-2 text-sm">View & Apply</Link>
      </div>
      <p className="mt-3 text-xs text-gray-400">Deadline: {campaign.deadline} · {campaign.applicants} applicants</p>
    </article>
  );
}
