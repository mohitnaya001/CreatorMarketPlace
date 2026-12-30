// ============================================================
// ProfileDetail.jsx — full talent profile page.
// Tabs: Portfolio / Services & Pricing / About.
// Buttons: Collaborate, Shortlist, Book (demo payment).
// ============================================================
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProfileById, getAllTalent } from '../services/creatorService.js';
import { formatINR } from '../utils/validation.js';
import { useApp } from '../context/AppContext.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import ProfileCard from '../components/ProfileCard.jsx';
import CollabModal from '../components/modals/CollabModal.jsx';
import PaymentDemoModal from '../components/modals/PaymentDemoModal.jsx';

export default function ProfileDetail(){
  const { id } = useParams();
  const profile = getProfileById(id);
  const [tab,setTab]=useState('portfolio');
  const [collab,setCollab]=useState(false);
  const [payment,setPayment]=useState(null);
  const { shortlist, toggleShortlist } = useApp();
  if(!profile) return (<main className="mx-auto max-w-3xl px-4 py-20 text-center">
    <h1 className="text-3xl font-extrabold">Profile not found</h1>
    <p className="mt-2 text-gray-500">This profile does not exist.</p>
    <Link to="/explore/creators" className="btn mt-6">Explore Creators</Link></main>);
  const related = getAllTalent().filter(p=>p.id!==profile.id && p.type===profile.type).slice(0,4);
  return (<main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    {/* Profile header */}
    <section className="card overflow-hidden">
      <div className="h-28 bg-gradient-to-r from-brand-200 to-brand-100"/>
      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-end sm:p-8">
        <img src={profile.photo} alt={profile.name} className="-mt-20 h-32 w-32 rounded-4xl border-4 border-white object-cover shadow-soft"/>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2"><h1 className="text-3xl font-extrabold">{profile.name}</h1>
            <span className="chip">✓ Verified</span><StatusBadge status={profile.availability}/></div>
          <p className="mt-1 text-gray-500">{profile.role} · {profile.location} · {profile.experience} experience</p>
          <p className="mt-2 text-gray-600">{profile.bio}</p>
          <div className="mt-3 flex flex-wrap gap-2">{profile.skills.map(s=><span key={s} className="chip">{s}</span>)}
            {profile.languages.map(l=><span key={l} className="chip bg-white border border-line text-gray-600">{l}</span>)}</div>
        </div>
        <div className="space-y-2">
          <p className="text-2xl font-extrabold">{formatINR(profile.rate)}<span className="text-sm font-normal text-gray-500"> starting</span></p>
          <p className="text-sm text-gray-500">★ {profile.rating} ({profile.reviews} reviews)</p>
          <div className="flex gap-2">
            <button className="btn px-5 py-2.5 text-sm" onClick={()=>setCollab(true)}>Collaborate</button>
            <button className="btn-outline px-5 py-2.5 text-sm" onClick={()=>toggleShortlist(profile.id)}>
              {shortlist.includes(profile.id)?'♥ Saved':'♡ Shortlist'}</button>
          </div>
        </div>
      </div>
      {profile.followers!=='—' && <p className="border-t border-line px-6 py-3 text-sm text-gray-500 sm:px-8">
        {profile.platform}: {profile.followers} followers</p>}
    </section>

    {/* Tabs */}
    <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto">
      {[['portfolio','Portfolio'],['services','Services & Pricing'],['about','About']].map(([key,label])=>(
        <button key={key} onClick={()=>setTab(key)}
          className={`whitespace-nowrap rounded-full px-5 py-2.5 font-semibold ${tab===key?'bg-brand-500 text-white':'bg-brand-50'}`}>{label}</button>))}
    </div>
    {tab==='portfolio' && <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {profile.portfolio.map(item=>(
        <figure key={item.title} className="card overflow-hidden">
          <img src={item.image} alt={item.title} loading="lazy" className="h-56 w-full object-cover"/>
          <figcaption className="flex justify-between p-4 font-semibold">{item.title}<span className="chip">{item.tag}</span></figcaption>
        </figure>))}</div>}
    {tab==='services' && <div className="mt-6 grid gap-5 md:grid-cols-2">
      {profile.services.map(s=>(
        <div key={s.name} className="card p-7">
          <h3 className="text-xl font-bold">{s.name}</h3>
          <p className="mt-2 text-3xl font-extrabold">{formatINR(s.price)}</p>
          <p className="text-sm text-gray-500">Delivery in {s.days} days</p>
          <ul className="mt-4 space-y-1 text-gray-600">{s.items.map(i=><li key={i}>✓ {i}</li>)}</ul>
          <button className="btn mt-5 w-full" onClick={()=>setPayment(s)}>Book Package</button>
        </div>))}</div>}
    {tab==='about' && <div className="card mt-6 p-7 leading-relaxed text-gray-700">
      <p>{profile.bio}</p>
      <p className="mt-3">Location: {profile.location}. Languages: {profile.languages.join(', ')}.
      Platform: {profile.platform}. Availability: {profile.availability}.</p>
      <p className="mt-3 text-sm text-gray-400">Rates and availability are confirmed before work begins.</p></div>}

    {/* Related profiles */}
    <h2 className="mt-14 text-2xl font-extrabold">Related Profiles</h2>
    <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {related.map(p=><ProfileCard key={p.id} profile={p}/>)}
    </div>
    {collab && <CollabModal profile={profile} onClose={()=>setCollab(false)}/>}
    {payment && <PaymentDemoModal amount={payment.price} title={`${payment.name} with ${profile.name}`} onClose={()=>setPayment(null)}/>}
  </main>);
}
