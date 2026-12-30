// CreateCampaign.jsx — brief form (demo) with validation and preview.
import { useState } from 'react';
import FormPage from '../components/FormPage.jsx';
import SuccessBox from '../components/SuccessBox.jsx';
import { required, minLength, positive, hasErrors, formatINR } from '../utils/validation.js';

export default function CreateCampaign(){
  const [form,setForm]=useState({});
  const [errors,setErrors]=useState({});
  const [done,setDone]=useState(false);
  const set=(k,v)=>setForm({...form,[k]:v});
  const submit=(e)=>{e.preventDefault();
    const err={
      name:minLength(form.name,5,'Title'),
      email:'',
      location:required(form.location,'Location / work mode'),
      bio:minLength(form.bio,30,'Description'),
      rate:positive(form.rate,'Budget'),
    };
    setErrors(err); if(hasErrors(err))return; setDone(true);};
  if(done) return (<FormPage title="Create a Campaign" subtitle="Invite influencers and UGC creators to promote your product." points={['Reach matched creators','Review and shortlist applicants','Track campaign status clearly']}>
    <SuccessBox title="Campaign published" text="Your brief is now published. Creators can apply and you can manage applicants from the brand dashboard."
      linkTo="/brand/projects" linkLabel="View Brand Projects"/></FormPage>);
  return (<FormPage title="Create a Campaign" subtitle="Invite influencers and UGC creators to promote your product." points={['Reach matched creators','Review and shortlist applicants','Track campaign status clearly']}>
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2"><label className="label">Title *</label>
        <input className="input" value={form.name||''} onChange={e=>set('name',e.target.value)} placeholder="Example: Skincare Reel Campaign"/>
        {errors.name&&<p className="error">{errors.name}</p>}</div>
      <div><label className="label">Category</label>
        <select className="input" value={form.category||'Influencers'} onChange={e=>set('category',e.target.value)}>
          <option>Influencers</option><option>UGC</option><option>Video Editing</option><option>AI Content</option>
          <option>Design</option><option>Photography</option></select></div>
      <div><label className="label">Budget (₹) *</label>
        <input type="number" className="input" value={form.rate||''} onChange={e=>set('rate',e.target.value)}/>
        {errors.rate&&<p className="error">{errors.rate}</p>}</div>
      <div><label className="label">Location / work mode *</label>
        <select className="input" value={form.location||''} onChange={e=>set('location',e.target.value)}>
          <option value="">Select work mode</option><option>Remote</option><option>On-site</option><option>Hybrid</option></select>
        {errors.location&&<p className="error">{errors.location}</p>}</div>
      <div><label className="label">Deadline</label>
        <input type="date" className="input" value={form.deadline||''} onChange={e=>set('deadline',e.target.value)}/></div>
      <div><label className="label">Platform</label>
        <select className="input" value={form.platform||'Instagram'} onChange={e=>set('platform',e.target.value)}>
          <option>Instagram</option><option>YouTube</option><option>Both</option></select></div>
      <div><label className="label">Number of creators</label>
        <input type="number" className="input" value={form.creators||''} onChange={e=>set('creators',e.target.value)} placeholder="Example: 10"/></div>
      <div><label className="label">Product / service</label>
        <input className="input" value={form.product||''} onChange={e=>set('product',e.target.value)} placeholder="What will creators promote?"/></div>
      <div><label className="label">Usage rights</label>
        <select className="input" value={form.usage||'Organic only'} onChange={e=>set('usage',e.target.value)}>
          <option>Organic only</option><option>30 days paid ads</option><option>90 days paid ads</option></select></div>
      <div className="sm:col-span-2"><label className="label">Description *</label>
        <textarea className="input" rows="4" value={form.bio||''} onChange={e=>set('bio',e.target.value)}
          placeholder="Describe deliverables, style and expectations (minimum 30 characters)..."/>
        {errors.bio&&<p className="error">{errors.bio}</p>}</div>
      {/* Live preview of the brief */}
      {form.name && <div className="rounded-3xl bg-brand-50 p-5 sm:col-span-2">
        <p className="text-sm font-bold text-brand-600">Preview</p>
        <h3 className="mt-1 text-lg font-bold">{form.name}</h3>
        <p className="text-sm text-gray-500">{form.category||'Influencers'} · {form.rate?formatINR(form.rate):'Budget not set'} · {form.location||'Work mode not set'}</p>
      </div>}
      <button className="btn w-full sm:col-span-2">Publish</button>
    </form></FormPage>);
}
