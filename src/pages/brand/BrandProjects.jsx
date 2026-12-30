// BrandProjects.jsx — brand projects with demo applicants.
// Brand can shortlist or select applicants (local state).
import { useState } from 'react';
import { getCampaigns } from '../../services/campaignService.js';
import { getCreators } from '../../services/creatorService.js';
import StatusBadge from '../../components/StatusBadge.jsx';
import { formatINR } from '../../utils/validation.js';
import { useApp } from '../../context/AppContext.jsx';

export default function BrandProjects(){
  const { showToast } = useApp();
  const [statuses,setStatuses]=useState({});
  const applicants=getCreators().slice(0,4);
  const setStatus=(id,s)=>{setStatuses({...statuses,[id]:s});showToast('Applicant marked as '+s+'.');};
  return (<div>
    <h1 className="text-3xl font-extrabold">My Projects & Applicants</h1>
    <p className="mt-1 text-gray-500">Review applicants and update their status.</p>
    <div className="mt-6 space-y-4">
      {getCampaigns().slice(0,4).map(c=>(
        <div key={c.id} className="card flex flex-wrap items-center gap-3 p-5">
          <div><p className="font-bold">{c.title}</p>
          <p className="text-sm text-gray-500">{c.type} · {formatINR(c.budget)} · {c.applicants} applicants</p></div>
          <span className="ml-auto"><StatusBadge status={c.status}/></span>
        </div>))}
    </div>
    <h2 className="mt-10 text-2xl font-extrabold">Recent Applicants</h2>
    <div className="mt-5 grid gap-5 md:grid-cols-2">
      {applicants.map(p=>(
        <div key={p.id} className="card p-5">
          <div className="flex items-center gap-4">
            <img src={p.photo} alt={p.name} className="h-16 w-16 rounded-3xl object-cover"/>
            <div><p className="font-bold">{p.name}</p><p className="text-sm text-gray-500">{p.role} · ★ {p.rating}</p></div>
            <span className="ml-auto"><StatusBadge status={statuses[p.id]||'Under review'}/></span>
          </div>
          <div className="mt-4 flex gap-2">
            <button className="btn flex-1 px-4 py-2 text-sm" onClick={()=>setStatus(p.id,'Shortlisted')}>Shortlist</button>
            <button className="btn-outline flex-1 px-4 py-2 text-sm" onClick={()=>setStatus(p.id,'Selected')}>Select</button>
          </div>
        </div>))}
    </div></div>);
}
