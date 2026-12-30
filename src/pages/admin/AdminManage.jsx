// AdminManage.jsx — campaigns, categories, reports and
// featured content controls (all demo, local state).
import { useState } from 'react';
import { categories } from '../../data/categories.js';
import { getCampaigns } from '../../services/campaignService.js';
import StatusBadge from '../../components/StatusBadge.jsx';
import { useApp } from '../../context/AppContext.jsx';
export default function AdminManage(){
  const { showToast } = useApp();
  const [tab,setTab]=useState('campaigns');
  const [campaignStatus,setCampaignStatus]=useState({});
  const [reports,setReports]=useState([
    {id:1,text:'Profile photo quality is low.',status:'Pending'},
    {id:2,text:'Campaign brief needs more detail.',status:'Pending'}]);
  const tabs=[['campaigns','Campaigns'],['categories','Categories'],['reports','Reports'],['featured','Featured']];
  return (<div>
    <h1 className="text-3xl font-extrabold">Manage Platform</h1>
    <p className="mt-1 text-gray-500">Manage campaigns, categories, reports and featured content.</p>
    <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto">
      {tabs.map(([key,label])=>(
        <button key={key} onClick={()=>setTab(key)}
          className={`whitespace-nowrap rounded-full px-5 py-2.5 font-semibold ${tab===key?'bg-brand-500 text-white':'bg-white border border-line'}`}>{label}</button>))}
    </div>
    {tab==='campaigns' && <div className="card mt-5 divide-y divide-line">
      {getCampaigns().map(c=>(
        <div key={c.id} className="flex flex-wrap items-center gap-3 p-4">
          <div><p className="font-bold">{c.title}</p><p className="text-sm text-gray-500">{c.brand}</p></div>
          <span className="ml-auto"><StatusBadge status={campaignStatus[c.id]||c.status}/></span>
          <button className="btn-outline px-4 py-1.5 text-sm"
            onClick={()=>{const next=(campaignStatus[c.id]||c.status)==='Open'?'Closed':'Open';
              setCampaignStatus({...campaignStatus,[c.id]:next});
              showToast('Campaign status updated to '+next+'.');}}>
            {(campaignStatus[c.id]||c.status)==='Open'?'Close':'Reopen'}</button>
        </div>))}</div>}
    {tab==='categories' && <div className="mt-5 grid gap-4 sm:grid-cols-2">
      {categories.map(c=>(<div key={c.id} className="card flex items-center gap-4 p-5">
        <span className="text-2xl">{c.icon}</span>
        <div><p className="font-bold">{c.name}</p><p className="text-sm text-gray-500">{c.desc}</p></div>
        <button className="ml-auto text-sm font-bold text-brand-600" onClick={()=>showToast('Category updated successfully.')}>Edit</button>
      </div>))}</div>}
    {tab==='reports' && <div className="card mt-5 divide-y divide-line">
      {reports.map(r=>(<div key={r.id} className="flex flex-wrap items-center gap-3 p-5">
        <p className="font-medium">{r.text}</p>
        <span className="ml-auto"><StatusBadge status={r.status}/></span>
        <button className="btn px-4 py-1.5 text-sm"
          onClick={()=>{setReports(reports.map(x=>x.id===r.id?{...x,status:'Approved'}:x));
            showToast('Report resolved.');}}>Resolve</button>
      </div>))}</div>}
    {tab==='featured' && <div className="card mt-5 space-y-4 p-7">
      <h2 className="text-xl font-bold">Featured Content Controls</h2>
      {['Show featured creators on homepage','Show featured professionals on homepage','Show open campaigns on homepage'].map(label=>(
        <label key={label} className="flex items-center gap-3 font-medium">
          <input type="checkbox" defaultChecked className="h-5 w-5 accent-brand-500"
            onChange={()=>showToast('Featured setting updated.')}/> {label}</label>))}
    </div>}
  </div>);
}
