// Applications.jsx — my applications, collaboration
// requests and notifications with status filters.
import { useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';
import { notifications } from '../../data/notifications.js';

export default function Applications(){
  const { applications, collaborations } = useApp();
  const [filter,setFilter]=useState('All');
  const list = filter==='All' ? applications : applications.filter(a=>a.status===filter);
  return (<div>
    <h1 className="text-3xl font-extrabold">Applications & Requests</h1>
    <p className="mt-1 text-gray-500">Track applications and collaboration requests.</p>
    {/* Status filter buttons */}
    <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto">
      {['All','Submitted','Under review','Shortlisted'].map(s=>(
        <button key={s} onClick={()=>setFilter(s)}
          className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${filter===s?'bg-brand-500 text-white':'bg-white border border-line'}`}>{s}</button>))}
    </div>
    <div className="card mt-5 divide-y divide-line">
      {list.length===0
        ? <p className="p-8 text-center text-gray-500">No applications with this status yet.</p>
        : list.map(a=>(<div key={a.id} className="flex flex-wrap items-center gap-3 p-5">
            <div><p className="font-bold">{a.campaign}</p><p className="text-sm text-gray-500">Applied: {a.date}</p></div>
            <span className="ml-auto"><StatusBadge status={a.status}/></span></div>))}
    </div>
    <h2 className="mt-10 text-2xl font-extrabold">Collaboration Requests</h2>
    <div className="card mt-5 divide-y divide-line">
      {collaborations.map(c=>(<div key={c.id} className="flex flex-wrap items-center gap-3 p-5">
        <div><p className="font-bold">{c.name} — {c.service}</p>
        <p className="text-sm text-gray-500">{c.direction} request</p></div>
        <span className="ml-auto"><StatusBadge status={c.status}/></span></div>))}
    </div>
    <h2 className="mt-10 text-2xl font-extrabold">Notifications & Settings</h2>
    <div className="card mt-5 space-y-4 p-6">
      {notifications.map(n=>(<p key={n.id} className="text-sm"><span className="font-bold">{n.title}:</span> {n.text}
        <span className="text-gray-400"> · {n.time}</span></p>))}
      <label className="flex items-center gap-3 font-medium">
        <input type="checkbox" defaultChecked className="h-5 w-5 accent-brand-500"/> Email me about new campaigns</label>
      <label className="flex items-center gap-3 font-medium">
        <input type="checkbox" defaultChecked className="h-5 w-5 accent-brand-500"/> Show my profile in search</label>
    </div></div>);
}
