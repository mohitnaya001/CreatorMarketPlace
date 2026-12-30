// Portfolio.jsx — manage portfolio items and service
// packages in local demo state (add / remove).
import { useState } from 'react';
import { formatINR, required, positive, hasErrors } from '../../utils/validation.js';
import { useApp } from '../../context/AppContext.jsx';

export default function Portfolio(){
  const { showToast } = useApp();
  const [items,setItems]=useState([
    {id:1,title:'Skincare UGC Video',tag:'UGC',image:'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80'},
    {id:2,title:'Fashion Reel Edit',tag:'Editing',image:'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80'},
    {id:3,title:'Product Photo Set',tag:'Photography',image:'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80'},
  ]);
  const [packages,setPackages]=useState([
    {id:1,name:'Basic Package',price:8000,days:3},{id:2,name:'Premium Package',price:16000,days:5}]);
  const [form,setForm]=useState({title:'',name:'',price:''});
  const [errors,setErrors]=useState({});
  // Add a portfolio item (demo image is reused)
  const addItem=(e)=>{e.preventDefault();
    const err={title:required(form.title,'Portfolio title')}; setErrors(err);
    if(hasErrors(err))return;
    setItems([...items,{id:Date.now(),title:form.title,tag:'New',
      image:'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&q=80'}]);
    setForm({...form,title:''}); showToast('Portfolio item added.');};
  // Add a service package
  const addPackage=(e)=>{e.preventDefault();
    const err={name:required(form.name,'Package name'),price:positive(form.price,'Package price')};
    setErrors(err); if(hasErrors(err))return;
    setPackages([...packages,{id:Date.now(),name:form.name,price:Number(form.price),days:3}]);
    setForm({...form,name:'',price:''}); showToast('Service package added.');};
  return (<div>
    <h1 className="text-3xl font-extrabold">Portfolio & Services</h1>
    <p className="mt-1 text-gray-500">Add or remove portfolio items and packages.</p>
    <form onSubmit={addItem} noValidate className="card mt-6 flex flex-col gap-3 p-5 sm:flex-row">
      <div className="flex-1"><input className="input" placeholder="New portfolio title *"
        value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
        {errors.title&&<p className="error">{errors.title}</p>}</div>
      <button className="btn">Add Portfolio Item</button>
    </form>
    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(item=>(<figure key={item.id} className="card overflow-hidden">
        <img src={item.image} alt={item.title} className="h-44 w-full object-cover"/>
        <figcaption className="flex items-center justify-between p-4">
          <span className="font-semibold">{item.title}</span>
          <button className="text-sm font-bold text-red-500"
            onClick={()=>{setItems(items.filter(i=>i.id!==item.id));showToast('Portfolio item removed.');}}>Remove</button>
        </figcaption></figure>))}
    </div>
    {items.length===0 && <div className="card mt-6 p-10 text-center text-gray-500">No portfolio items yet. Add your first work above.</div>}
    <h2 className="mt-10 text-2xl font-extrabold">Service Packages</h2>
    <form onSubmit={addPackage} noValidate className="card mt-5 grid gap-3 p-5 sm:grid-cols-3">
      <div><input className="input" placeholder="Package name *" value={form.name}
        onChange={e=>setForm({...form,name:e.target.value})}/>
        {errors.name&&<p className="error">{errors.name}</p>}</div>
      <div><input type="number" className="input" placeholder="Price (₹) *" value={form.price}
        onChange={e=>setForm({...form,price:e.target.value})}/>
        {errors.price&&<p className="error">{errors.price}</p>}</div>
      <button className="btn">Add Package</button>
    </form>
    <div className="mt-5 grid gap-5 md:grid-cols-2">
      {packages.map(p=>(<div key={p.id} className="card flex items-center justify-between p-6">
        <div><h3 className="font-bold">{p.name}</h3><p className="text-sm text-gray-500">Delivery in {p.days} days</p></div>
        <p className="text-xl font-extrabold">{formatINR(p.price)}</p></div>))}
    </div></div>);
}
