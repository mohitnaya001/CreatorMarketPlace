// CollabModal.jsx — send a collaboration request (demo).
import { useState } from 'react';
import Modal from './Modal.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { minLength, positive, hasErrors } from '../../utils/validation.js';

export default function CollabModal({ profile, onClose }) {
  const { addCollaboration } = useApp();
  const [form, setForm] = useState({ service:'Video Editing', summary:'', budget:'', timeline:'1 week' });
  const [errors, setErrors] = useState({}); const [done, setDone] = useState(false);
  const set=(k,v)=>setForm({...form,[k]:v});
  const submit=(e)=>{ e.preventDefault();
    const err={summary:minLength(form.summary,15,'Project summary'),budget:positive(form.budget,'Budget')};
    setErrors(err); if(hasErrors(err)) return;
    addCollaboration(profile.name, form.service); setDone(true); };
  if (done) return <Modal title="Request Sent" onClose={onClose}>
    <div className="py-6 text-center"><p className="text-5xl text-brand-500">✓</p>
    <p className="mt-3 font-semibold">Collaboration request sent to {profile.name}.</p>
    <button className="btn mt-5" onClick={onClose}>Done</button></div></Modal>;
  return (
    <Modal title={`Collaborate with ${profile.name}`} onClose={onClose}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <div><label className="label">Service needed</label>
          <select className="input" value={form.service} onChange={e=>set('service',e.target.value)}>
            <option>Video Editing</option><option>UGC Creation</option><option>Design</option><option>AI Content</option><option>Voice Over</option></select></div>
        <div><label className="label">Project summary *</label>
          <textarea className="input" rows="3" value={form.summary} onChange={e=>set('summary',e.target.value)} placeholder="Describe your project in short..."/>
          {errors.summary && <p className="error">{errors.summary}</p>}</div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Budget (₹) *</label>
            <input type="number" className="input" value={form.budget} onChange={e=>set('budget',e.target.value)}/>
            {errors.budget && <p className="error">{errors.budget}</p>}</div>
          <div><label className="label">Timeline</label>
            <select className="input" value={form.timeline} onChange={e=>set('timeline',e.target.value)}>
              <option>3 days</option><option>1 week</option><option>2 weeks</option><option>1 month</option></select></div>
        </div>
        <button className="btn w-full">Send Request</button>
      </form>
    </Modal>
  );
}
