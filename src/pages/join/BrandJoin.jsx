// BrandJoin.jsx — onboarding form (demo).
// Validates fields in professional English, then shows a
// pending-review success screen. Nothing is sent to a server.
import { useState } from 'react';
import FormPage from '../../components/FormPage.jsx';
import SuccessBox from '../../components/SuccessBox.jsx';
import { required, emailError, minLength, positive, hasErrors } from '../../utils/validation.js';

export default function BrandJoin(){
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
  if(done) return (<FormPage title="Join as a Brand" subtitle="Post campaigns and hire creative talent." points={['Post projects and campaigns','Shortlist the best talent','Manage applicants easily']}>
    <SuccessBox title="Brand profile submitted" text="Your profile is pending review. Our team will review it and notify you once it is approved."
      linkTo="/dashboard" linkLabel="Go to Dashboard"/></FormPage>);
  return (<FormPage title="Join as a Brand" subtitle="Post campaigns and hire creative talent." points={['Post projects and campaigns','Shortlist the best talent','Manage applicants easily']}>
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

      <div><label className="label">Industry</label>
        <select className="input" value={form.industry||'Beauty'} onChange={e=>set('industry',e.target.value)}>
          <option>Beauty</option><option>Fashion</option><option>Food</option><option>Technology</option><option>Fitness</option><option>Travel</option></select></div>
      <div><label className="label">Website</label>
        <input className="input" value={form.website||''} onChange={e=>set('website',e.target.value)} placeholder="https://..."/></div>
      <div><label className="label">Monthly creator budget (₹)</label>
        <input type="number" className="input" value={form.rate||''} onChange={e=>set('rate',e.target.value)}/>
        {errors.rate&&<p className="error">{errors.rate}</p>}</div>

      <div className="sm:col-span-2"><label className="label">Bio / description *</label>
        <textarea className="input" rows="4" value={form.bio||''} onChange={e=>set('bio',e.target.value)} placeholder="Write at least 30 characters about your work..."/>
        {errors.bio&&<p className="error">{errors.bio}</p>}</div>

      <button className="btn w-full sm:col-span-2">Submit for Review</button>
    </form></FormPage>);
}
