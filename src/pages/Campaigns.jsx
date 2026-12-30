// Campaigns.jsx — list of demo projects & campaigns
// with search and category filter.
import { useMemo, useState } from 'react';
import { getCampaigns } from '../services/campaignService.js';
import { categories } from '../data/categories.js';
import CampaignCard from '../components/CampaignCard.jsx';
export default function Campaigns(){
  const [search,setSearch]=useState(''); const [category,setCategory]=useState('all');
  const list=useMemo(()=>getCampaigns().filter(c=>
    (c.title+' '+c.brand).toLowerCase().includes(search.toLowerCase()) &&
    (category==='all'||c.category===category)),[search,category]);
  return (<main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <h1 className="text-4xl font-extrabold">Campaigns & Projects</h1>
    <p className="mt-2 text-gray-500">Apply to open briefs from leading brands.</p>
    <div className="card mt-6 grid gap-3 p-4 md:grid-cols-3">
      <input className="input md:col-span-2" placeholder="Search campaigns or brands..." value={search} onChange={e=>setSearch(e.target.value)} aria-label="Search campaigns"/>
      <select className="input" value={category} onChange={e=>setCategory(e.target.value)} aria-label="Category">
        <option value="all">All categories</option>
        {categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
    </div>
    {list.length===0
      ? <div className="card mt-6 p-12 text-center"><h2 className="text-xl font-bold">No campaigns found</h2>
          <p className="text-gray-500">Please try a different search or category.</p></div>
      : <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map(c=><CampaignCard key={c.id} campaign={c}/>)}</div>}
  </main>);
}
