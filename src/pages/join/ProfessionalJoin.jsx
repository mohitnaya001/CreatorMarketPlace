// ProfessionalJoin.jsx — onboarding form (demo).
// Validates fields in professional English, then shows a
// pending-review success screen. Nothing is sent to a server.
import { useState } from 'react';
import FormPage from '../../components/FormPage.jsx';
import SuccessBox from '../../components/SuccessBox.jsx';
import { required, emailError, minLength, positive, hasErrors } from '../../utils/validation.js';

export default function ProfessionalJoin(){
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
  if(done) return (<FormPage title="Join as a Professional" subtitle="Sell your creative services to brands and creators." points={['Create service packages','Get project enquiries','Work with creators and brands']}>
    <SuccessBox title="Professional profile submitted" text="Your profile is pending review. Our team will review it and notify you once it is approved."
      linkTo="/dashboard" linkLabel="Go to Dashboard"/></FormPage>);
  return (<FormPage title="Join as a Professional" subtitle="Sell your creative services to brands and creators." points={['Create service packages','Get project enquiries','Work with creators and brands']}>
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

      <div><label className="label">Service category</label>
        <select className="input" value={form.category||'Video Editing'} onChange={e=>set('category',e.target.value)}>
          <option>Video Editing</option><option>AI Content</option><option>Design</option><option>Motion & VFX</option>
          <option>Writing</option><option>Photography</option><option>Voice & Audio</option><option>Social Media</option></select></div>
      <div><label className="label">Skills</label>
        <input className="input" value={form.skills||''} onChange={e=>set('skills',e.target.value)} placeholder="Premiere Pro, Reels"/></div>
      <div><label className="label">Tools you use</label>
        <input className="input" value={form.tools||''} onChange={e=>set('tools',e.target.value)} placeholder="Photoshop, After Effects"/></div>
      <div><label className="label">Starting price (₹)</label>
        <input type="number" className="input" value={form.rate||''} onChange={e=>set('rate',e.target.value)}/>
        {errors.rate&&<p className="error">{errors.rate}</p>}</div>
      <div><label className="label">Turnaround time</label>
        <select className="input" value={form.turnaround||'3 days'} onChange={e=>set('turnaround',e.target.value)}>
          <option>1 day</option><option>3 days</option><option>1 week</option></select></div>
      <div><label className="label">Portfolio link</label>
        <input className="input" value={form.portfolio||''} onChange={e=>set('portfolio',e.target.value)} placeholder="https://..."/></div>

      <div className="sm:col-span-2"><label className="label">Bio / description *</label>
        <textarea className="input" rows="4" value={form.bio||''} onChange={e=>set('bio',e.target.value)} placeholder="Write at least 30 characters about your work..."/>
        {errors.bio&&<p className="error">{errors.bio}</p>}</div>

      <button className="btn w-full sm:col-span-2">Submit for Review</button>
    </form></FormPage>);
}
