// CampaignDetail.jsx — one campaign with Apply button.
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCampaignById } from '../services/campaignService.js';
import { formatINR } from '../utils/validation.js';
import StatusBadge from '../components/StatusBadge.jsx';
import ApplyModal from '../components/modals/ApplyModal.jsx';
export default function CampaignDetail(){
  const { id } = useParams();
  const campaign = getCampaignById(id);
  const [applyOpen,setApplyOpen]=useState(false);
  // Error state: campaign id does not exist
  if(!campaign) return (<main className="mx-auto max-w-3xl px-4 py-20 text-center">
    <h1 className="text-3xl font-extrabold">Campaign not found</h1>
    <p className="mt-2 text-gray-500">This campaign does not exist or was removed.</p>
    <Link to="/campaigns" className="btn mt-6">Back to Campaigns</Link></main>);
  return (<main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
    <Link to="/campaigns" className="font-bold text-brand-600">← All campaigns</Link>
    <div className="card mt-4 p-7 sm:p-9">
      <div className="flex flex-wrap items-center gap-3"><span className="chip">{campaign.type}</span><StatusBadge status={campaign.status}/><span className="chip">Campaign brief</span></div>
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{campaign.title}</h1>
      <p className="mt-1 text-gray-500">{campaign.brand} · {campaign.platform} · {campaign.location}</p>
      <p className="mt-5 leading-relaxed text-gray-700">{campaign.desc}</p>
      <h2 className="mt-7 text-xl font-bold">Deliverables</h2>
      <ul className="mt-2 space-y-1 text-gray-600">{campaign.deliverables.map(d=><li key={d}>✓ {d}</li>)}</ul>
      <div className="mt-7 grid gap-4 rounded-3xl bg-brand-50 p-5 sm:grid-cols-3">
        <div><p className="text-sm text-gray-500">Budget</p><p className="text-xl font-extrabold">{formatINR(campaign.budget)}</p></div>
        <div><p className="text-sm text-gray-500">Deadline</p><p className="text-xl font-extrabold">{campaign.deadline}</p></div>
        <div><p className="text-sm text-gray-500">Applicants</p><p className="text-xl font-extrabold">{campaign.applicants}</p></div>
      </div>
      <button className="btn mt-7 w-full sm:w-auto" onClick={()=>setApplyOpen(true)}>Apply Now</button>
    </div>
    {applyOpen && <ApplyModal campaign={campaign} onClose={()=>setApplyOpen(false)}/>}
  </main>);
}
