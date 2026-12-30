// AdminUsers.jsx — approve, reject or suspend demo users.
// Search + status filter included.
import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';
export default function AdminUsers(){
  const { adminUsers, setUserStatus } = useApp();
  const [search,setSearch]=useState(''); const [filter,setFilter]=useState('All');
  const list=useMemo(()=>adminUsers.filter(u=>
    u.name.toLowerCase().includes(search.toLowerCase()) &&
    (filter==='All'||u.status===filter)),[adminUsers,search,filter]);
  return (<div>
    <h1 className="text-3xl font-extrabold">Manage Users</h1>
    <p className="mt-1 text-gray-500">Approve, reject or suspend profiles.</p>
    <div className="card mt-6 grid gap-3 p-4 md:grid-cols-3">
      <input className="input md:col-span-2" placeholder="Search users..." value={search}
        onChange={e=>setSearch(e.target.value)} aria-label="Search users"/>
      <select className="input" value={filter} onChange={e=>setFilter(e.target.value)} aria-label="Status filter">
        <option>All</option><option>Approved</option><option>Pending review</option>
        <option>Rejected</option><option>Suspended</option></select>
    </div>
    <div className="card mt-5 divide-y divide-line">
      {list.length===0
        ? <p className="p-8 text-center text-gray-500">No users match your search.</p>
        : list.map(u=>(
          <div key={u.id} className="flex flex-wrap items-center gap-3 p-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 font-extrabold text-brand-600">{u.name[0]}</span>
            <div><p className="font-bold">{u.name}</p><p className="text-sm text-gray-500">{u.role}</p></div>
            <span className="ml-auto"><StatusBadge status={u.status}/></span>
            <div className="flex gap-2">
              <button className="rounded-full bg-green-100 px-3 py-1.5 text-sm font-bold text-green-700" onClick={()=>setUserStatus(u.id,'Approved')}>Approve</button>
              <button className="rounded-full bg-red-100 px-3 py-1.5 text-sm font-bold text-red-700" onClick={()=>setUserStatus(u.id,'Rejected')}>Reject</button>
              <button className="rounded-full bg-amber-100 px-3 py-1.5 text-sm font-bold text-amber-700" onClick={()=>setUserStatus(u.id,'Suspended')}>Suspend</button>
            </div>
          </div>))}
    </div></div>);
}
