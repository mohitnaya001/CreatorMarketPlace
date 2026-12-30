// ============================================================
// PaymentDemoModal.jsx — DEMO payment screen only.
// No real money moves. No card details are sent anywhere.
// Backend team will connect a real payment gateway later.
// ============================================================
import { useState } from 'react';
import Modal from './Modal.jsx';
import { formatINR } from '../../utils/validation.js';

export default function PaymentDemoModal({ amount, title, onClose }) {
  const [method, setMethod] = useState('UPI');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  // Fake processing delay, then success message
  const pay = () => { setLoading(true); setTimeout(()=>{ setLoading(false); setDone(true); }, 900); };
  if (done) return <Modal title="Payment Successful" onClose={onClose}>
    <div className="py-6 text-center"><p className="text-5xl text-green-500">✓</p>
    <p className="mt-3 font-semibold">{formatINR(amount)} payment completed via {method}.</p>
    <p className="text-sm text-gray-500">A payment receipt has been sent to your email.</p>
    <button className="btn mt-5" onClick={onClose}>Done</button></div></Modal>;
  return (
    <Modal title="Secure Payment" onClose={onClose}>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-1 text-3xl font-extrabold">{formatINR(amount)}</p>
      <span className="chip mt-2">Secure checkout</span>
      {/* Payment method options */}
      <div className="mt-5 space-y-3">
        {['UPI','Card','Wallet'].map(m=>(
          <label key={m} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 font-semibold ${method===m?'border-brand-400 bg-brand-50':'border-line'}`}>
            <input type="radio" name="pay" checked={method===m} onChange={()=>setMethod(m)} className="accent-brand-500"/> {m}
            <span className="ml-auto text-sm font-normal text-gray-400">{m==='UPI'?'GPay / PhonePe / Paytm':m==='Card'?'Credit / Debit card':'Wallet'}</span>
          </label>))}
      </div>
      <button className="btn mt-6 w-full" disabled={loading} onClick={pay}>
        {loading ? 'Processing payment...' : `Pay ${formatINR(amount)}`}
      </button>
    </Modal>
  );
}
