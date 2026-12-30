// Overview.jsx — creator dashboard home.
// Shows profile completion, demo stats, recommended
// campaigns and notifications.
import { Link } from 'react-router-dom';
import StatCard from '../../components/StatCard.jsx';
import CampaignCard from '../../components/CampaignCard.jsx';
import { getCampaigns } from '../../services/campaignService.js';
import { notifications } from '../../data/notifications.js';
import { useApp } from '../../context/AppContext.jsx';

export default function Overview(){
  const { applications, collaborations } = useApp();
  return (<div>
    <h1 className="text-3xl font-extrabold">Creator Dashboard</h1>
    <p className="mt-1 text-gray-500">Welcome back. Here is your activity summary.</p>
    {/* Profile completion bar */}
    <div className="card mt-6 p-6">
      <div className="flex justify-between font-semibold"><span>Profile completion</span><span>80%</span></div>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-brand-100">
        <div className="h-full w-4/5 rounded-full bg-brand-500"/></div>
      <p className="mt-2 text-sm text-gray-500">Add portfolio work to reach 100%.</p>
      <Link to="/dashboard/portfolio" className="btn mt-4 px-5 py-2 text-sm">Complete Portfolio</Link>
    </div>
    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Profile views" value="1,248" hint="Updated today"/>
      <StatCard label="Enquiries" value="36" hint="Updated today"/>
      <StatCard label="My applications" value={applications.length}/>
      <StatCard label="Collaboration requests" value={collaborations.length}/>
    </div>
    <h2 className="mt-10 text-2xl font-extrabold">Recommended Campaigns</h2>
    <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {getCampaigns().slice(0,3).map(c=><CampaignCard key={c.id} campaign={c}/>)}
    </div>
    <h2 className="mt-10 text-2xl font-extrabold">Notifications</h2>
    <div className="card mt-5 divide-y divide-line">
      {notifications.map(n=>(
        <div key={n.id} className="flex gap-3 p-5">
          <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${n.read?'bg-gray-300':'bg-brand-500'}`}/>
          <div><p className="font-bold">{n.title}</p><p className="text-sm text-gray-500">{n.text}</p></div>
          <span className="ml-auto text-xs text-gray-400">{n.time}</span>
        </div>))}
    </div>
  </div>);
}
