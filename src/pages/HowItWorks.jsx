// HowItWorks.jsx — how the platform works + FAQ + contact.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { required, emailError, minLength, hasErrors } from '../utils/validation.js';
import { useApp } from '../context/AppContext.jsx';
export default function HowItWorks(){
  const { showToast } = useApp();
  const [form,setForm]=useState({name:'',email:'',message:''}); const [errors,setErrors]=useState({});
  const submit=(e)=>{e.preventDefault();
    const err={name:required(form.name,'Name'),email:emailError(form.email),message:minLength(form.message,10,'Message')};
    setErrors(err); if(hasErrors(err))return;
    showToast('Message sent successfully.'); setForm({name:'',email:'',message:''});};
  const steps=[['Discover','Search creators and professionals by category, skill, budget and language.'],
    ['Connect','Send a collaboration request or apply to open campaigns.'],
    ['Create','Confirm deliverables, timeline and pricing before work starts.'],
    ['Earn','Deliver quality work and build long-term brand relationships.']];
  return (<main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
    <h1 className="text-4xl font-extrabold">How It Works</h1>
    <p className="mt-2 max-w-2xl text-gray-500">CreatorHub connects brands with influencers, UGC creators and creative professionals in one simple flow.</p>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(([t,d],i)=>(<div key={t} className="card p-7">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 font-extrabold text-white">{i+1}</span>
        <h2 className="mt-4 text-xl font-bold">{t}</h2><p className="mt-1 text-gray-500">{d}</p></div>))}
    </div>
    <div className="mt-10 grid gap-6 lg:grid-cols-2">
      <div className="card p-8"><h2 className="text-2xl font-extrabold">About & FAQ</h2>
        {[['Who can join?','Creators, professionals and brands. One person can hold multiple roles.'],
          ['Is my data secure?','Yes. Your information is handled securely and used only to manage your account and collaborations.'],
          ['How will backend connect?','Through the services layer in src/services. See README.']].map(([q,a])=>(
          <details key={q} className="mt-3 rounded-2xl bg-brand-50 p-4">
            <summary className="cursor-pointer font-bold">{q}</summary><p className="mt-1 text-sm text-gray-600">{a}</p></details>))}
        <div className="mt-6 flex gap-3"><Link to="/signup" className="btn">Join Now</Link>
        <Link to="/campaigns" className="btn-outline">View Campaigns</Link></div>
      </div>
      {/* Contact form with validation */}
      <form onSubmit={submit} noValidate className="card space-y-4 p-8">
        <h2 className="text-2xl font-extrabold">Contact Us</h2>
        <div><label className="label">Your name *</label>
          <input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
          {errors.name&&<p className="error">{errors.name}</p>}</div>
        <div><label className="label">Email *</label>
          <input className="input" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
          {errors.email&&<p className="error">{errors.email}</p>}</div>
        <div><label className="label">Message *</label>
          <textarea className="input" rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/>
          {errors.message&&<p className="error">{errors.message}</p>}</div>
        <button className="btn w-full">Send Message</button>
      </form>
    </div></main>);
}
