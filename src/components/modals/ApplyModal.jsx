// ApplyModal.jsx — apply to a campaign/project (demo).
// Validates the form, then saves application in app state.
import { useState } from 'react';
import Modal from './Modal.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { required, minLength, positive, hasErrors } from '../../utils/validation.js';

export default function ApplyModal({ campaign, onClose }) {
  const { addApplication } = useApp();
  const [form, setForm] = useState({ message:'', portfolio:'', price:'', availability:'Available now' });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const set = (k,v)=>setForm({...form,[k]:v});
  // Validate, then submit (demo only — nothing goes to a server)
  const submit = (e) => {
    e.preventDefault();
    const err = { message:minLength(form.message,20,'Message'), price:positive(form.price,'Proposed price') };
    setErrors(err); if (hasErrors(err)) return;
    addApplication(campaign.title); setDone(true);
  };
  if (done) return <Modal title="Application Submitted" onClose={onClose}>
    <div className="py-6 text-center"><p className="text-5xl text-brand-500">✓</p>
    <p className="mt-3 font-semibold">Your application was submitted successfully.</p>
    <p className="text-sm text-gray-500">You can see it in Dashboard → My Applications.</p>
    <button className="btn mt-5" onClick={onClose}>Done</button></div></Modal>;
  return (
    <Modal title={`Apply — ${campaign.title}`} onClose={onClose}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <div><label className="label">Your message *</label>
          <textarea className="input" rows="4" value={form.message} onChange={e=>set('message',e.target.value)} placeholder="Tell the brand why you are a good fit..."/>
          {errors.message && <p className="error">{errors.message}</p>}</div>
        <div><label className="label">Portfolio link</label>
          <input className="input" value={form.portfolio} onChange={e=>set('portfolio',e.target.value)} placeholder="https://..."/></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Proposed price (₹) *</label>
            <input type="number" className="input" value={form.price} onChange={e=>set('price',e.target.value)}/>
            {errors.price && <p className="error">{errors.price}</p>}</div>
          <div><label className="label">Availability</label>
            <select className="input" value={form.availability} onChange={e=>set('availability',e.target.value)}>
              <option>Available now</option><option>Available in 1 week</option><option>Available in 2 weeks</option></select></div>
        </div>
        <button className="btn w-full">Submit Application</button>
      </form>
    </Modal>
  );
}
