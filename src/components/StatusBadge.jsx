// StatusBadge.jsx — small coloured badge for any status text.
const colours = {
  'Approved':'bg-green-100 text-green-700','Open':'bg-green-100 text-green-700','Available':'bg-green-100 text-green-700',
  'Pending review':'bg-amber-100 text-amber-700','Pending':'bg-amber-100 text-amber-700','Under review':'bg-amber-100 text-amber-700','Busy':'bg-amber-100 text-amber-700',
  'Rejected':'bg-red-100 text-red-700','Suspended':'bg-red-100 text-red-700','Closed':'bg-gray-200 text-gray-700',
  'Submitted':'bg-brand-100 text-brand-700','Shortlisted':'bg-brand-200 text-brand-700','Selected':'bg-green-100 text-green-700',
};
export default function StatusBadge({ status }) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${colours[status]||'bg-brand-100 text-brand-700'}`}>{status}</span>;
}
