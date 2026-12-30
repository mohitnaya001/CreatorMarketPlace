// MyProfile.jsx — edit demo profile with validation.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { required, minLength, positive, hasErrors } from '../../utils/validation.js';
import { useApp } from '../../context/AppContext.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function MyProfile(){
  const { showToast } = useApp();
  const [form,setForm]=useState({name:'Creator',role:'UGC Creator',location:'Mumbai',
    languages:'English, Hindi',rate:'8000',availability:'Available',
    bio:'I create clean, brand-safe UGC videos and reels for beauty and lifestyle brands.'});
  const [errors,setErrors]=useState({});
  const set=(k,v)=>setForm({...form,[k]:v});
  const submit=(e)=>{e.preventDefault();
    const err={name:required(form.name,'Name'),location:required(form.location,'Location'),
      bio:minLength(form.bio,30,'Bio'),rate:positive(form.rate,'Starting rate')};
    setErrors(err); if(hasErrors(err))return;
    showToast('Profile saved successfully.');};
  return (<div>
    <div className="flex flex-wrap items-center gap-3">
      <h1 className="text-3xl font-extrabold">My Profile</h1><StatusBadge status="Approved"/>
    </div>
    <p className="mt-1 text-gray-500">Keep your profile updated to attract better opportunities.</p>
    <form onSubmit={submit} noValidate className="card mt-6 grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
      <div><label className="label">Full name *</label>
        <input className="input" value={form.name} onChange={e=>set('name',e.target.value)}/>
        {errors.name&&<p className="error">{errors.name}</p>}</div>
      <div><label className="label">Role</label>
        <input className="input" value={form.role} onChange={e=>set('role',e.target.value)}/></div>
      <div><label className="label">Location *</label>
        <input className="input" value={form.location} onChange={e=>set('location',e.target.value)}/>
        {errors.location&&<p className="error">{errors.location}</p>}</div>
      <div><label className="label">Languages</label>
        <input className="input" value={form.languages} onChange={e=>set('languages',e.target.value)}/></div>
      <div><label className="label">Starting rate (₹) *</label>
        <input type="number" className="input" value={form.rate} onChange={e=>set('rate',e.target.value)}/>
        {errors.rate&&<p className="error">{errors.rate}</p>}</div>
      <div><label className="label">Availability</label>
        <select className="input" value={form.availability} onChange={e=>set('availability',e.target.value)}>
          <option>Available</option><option>Busy</option></select></div>
      <div className="sm:col-span-2"><label className="label">Bio *</label>
        <textarea className="input" rows="4" value={form.bio} onChange={e=>set('bio',e.target.value)}/>
        {errors.bio&&<p className="error">{errors.bio}</p>}</div>
      <div className="flex gap-3 sm:col-span-2">
        <button className="btn">Save Profile</button>
        <Link to="/profile/t1" className="btn-outline">Preview Public Profile</Link>
      </div>
    </form></div>);
}
