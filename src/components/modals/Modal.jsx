// Modal.jsx — shared popup shell used by all modals.
export default function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true">
      <div className="fade-up max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-4xl bg-white p-6 shadow-soft sm:rounded-4xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">{title}</h2>
          <button aria-label="Close" onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 font-bold">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
