// CreatorJoin.jsx — onboarding form (demo).
// Validates fields in professional English, then shows a
// pending-review success screen. Nothing is sent to a server.
import { useState } from 'react';
import FormPage from '../../components/FormPage.jsx';
import SuccessBox from '../../components/SuccessBox.jsx';
import { required, emailError, minLength, positive, hasErrors } from '../../utils/validation.js';

export default function CreatorJoin(){
  const [form,setForm]=useState({});
  const [errors,setErrors]=useState({});
  const [done,setDone]=useState(false);
  const set=(k,v)=>setForm({...form,[k]:v});
  const submit=(e)=>{e.preventDefault();
    // Field validation rules for this form
    const err={
      name:required(form.name,'Full name'),
      email:emailError(form.email),
      location:required(form.location,'Location'),
      bio:minLength(form.bio,30,'Bio / description'),
      rate:form.rate?positive(form.rate,'Rate / budget'):'',
    };
    setErrors(err); if(hasErrors(err))return; setDone(true);};
  if(done) return (<FormPage title="Join as a Creator" subtitle="Create your influencer or UGC creator profile." points={['Showcase your portfolio','Apply to brand campaigns','Collaborate with editors']}>
    <SuccessBox title="Creator profile submitted" text="Your profile is pending review. Our team will review it and notify you once it is approved."
      linkTo="/dashboard" linkLabel="Go to Dashboard"/></FormPage>);
  return (<FormPage title="Join as a Creator" subtitle="Create your influencer or UGC creator profile." points={['Showcase your portfolio','Apply to brand campaigns','Collaborate with editors']}>
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      
      <div><label className="label">Full name *</label>
        <input className="input" value={form.name||''} onChange={e=>set('name',e.target.value)} placeholder="Your full name"/>
        {errors.name&&<p className="error">{errors.name}</p>}</div>
      <div><label className="label">Email *</label>
        <input className="input" type="email" value={form.email||''} onChange={e=>set('email',e.target.value)} placeholder="you@example.com"/>
        {errors.email&&<p className="error">{errors.email}</p>}</div>
      <div><label className="label">Location *</label>
        <input className="input" value={form.location||''} onChange={e=>set('location',e.target.value)} placeholder="City"/>
        {errors.location&&<p className="error">{errors.location}</p>}</div>

      <div><label className="label">Main platform</label>
        <select className="input" value={form.platform||'Instagram'} onChange={e=>set('platform',e.target.value)}>
          <option>Instagram</option><option>YouTube</option><option>Both</option></select></div>
      <div><label className="label">Niche</label>
        <select className="input" value={form.niche||'Lifestyle'} onChange={e=>set('niche',e.target.value)}>
          <option>Lifestyle</option><option>Beauty</option><option>Fitness</option><option>Food</option><option>Tech</option><option>Fashion</option><option>Travel</option></select></div>
      <div><label className="label">Followers (approx.)</label>
        <input className="input" value={form.followers||''} onChange={e=>set('followers',e.target.value)} placeholder="Example: 50000"/></div>
      <div><label className="label">Starting rate (₹)</label>
        <input type="number" className="input" value={form.rate||''} onChange={e=>set('rate',e.target.value)}/>
        {errors.rate&&<p className="error">{errors.rate}</p>}</div>
      <div><label className="label">Languages</label>
        <input className="input" value={form.languages||''} onChange={e=>set('languages',e.target.value)} placeholder="English, Hindi"/></div>
      <div><label className="label">Social profile link</label>
        <input className="input" value={form.social||''} onChange={e=>set('social',e.target.value)} placeholder="https://..."/></div>

      <div className="sm:col-span-2"><label className="label">Bio / description *</label>
        <textarea className="input" rows="4" value={form.bio||''} onChange={e=>set('bio',e.target.value)} placeholder="Write at least 30 characters about your work..."/>
        {errors.bio&&<p className="error">{errors.bio}</p>}</div>

      <button className="btn w-full sm:col-span-2">Submit for Review</button>
    </form></FormPage>);
}
