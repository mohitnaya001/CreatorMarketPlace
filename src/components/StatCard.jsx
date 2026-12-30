// StatCard.jsx — one number card for dashboards.
export default function StatCard({ label, value, hint }) {
  return (<div className="card p-6">
    <p className="text-sm font-semibold text-gray-500">{label}</p>
    <p className="mt-1 font-display text-3xl font-extrabold">{value}</p>
    {hint && <p className="mt-1 text-sm text-gray-400">{hint}</p>}
  </div>);
}
