// Login.jsx — demo login with role selection.
// No real authentication happens in this frontend build.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FormPage from '../components/FormPage.jsx';
import { useApp } from '../context/AppContext.jsx';
import { demoLogin } from '../services/authService.js';
import { emailError, minLength, hasErrors } from '../utils/validation.js';

export default function Login(){
  const [form,setForm]=useState({email:'',password:'',role:'creator'});
  const [errors,setErrors]=useState({});
  const { setRole,setUser,showToast }=useApp(); const navigate=useNavigate();
  const submit=(e)=>{e.preventDefault();
    const err={email:emailError(form.email),password:minLength(form.password,6,'Password')};
    setErrors(err); if(hasErrors(err))return;
    const result=demoLogin(form.email,form.role);
    setUser(result.user); setRole(form.role);
    showToast('Logged in successfully.');
    navigate(form.role==='brand'?'/brand':form.role==='admin'?'/admin':'/dashboard');};
  return (<FormPage title="Welcome back" subtitle="Login to your dashboard."
    points={['Role-based dashboards','Secure account access','Manage campaigns and collaborations']}>
    <form onSubmit={submit} noValidate className="space-y-4">
      <div><label className="label">Email *</label>
        <input className="input" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/>
        {errors.email&&<p className="error">{errors.email}</p>}</div>
      <div><label className="label">Password *</label>
        <input className="input" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Minimum 6 characters"/>
        {errors.password&&<p className="error">{errors.password}</p>}</div>
      <div><label className="label">Login as</label>
        <select className="input" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
          <option value="creator">Creator</option><option value="professional">Professional</option>
          <option value="brand">Brand</option><option value="admin">Admin</option></select></div>
      <button className="btn w-full">Login</button>
      <p className="text-center text-sm text-gray-500">New here? <Link to="/signup" className="font-bold text-brand-600">Create an account</Link></p>
    </form></FormPage>);
}
