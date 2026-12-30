// AdminDashboard.jsx — admin demo overview with stats
// and simple bar chart made with divs (no chart library).
import StatCard from '../../components/StatCard.jsx';
import { useApp } from '../../context/AppContext.jsx';
export default function AdminDashboard(){
  const { adminUsers } = useApp();
  const pending=adminUsers.filter(u=>u.status==='Pending review').length;
  const bars=[['Creators',72],['Professionals',58],['Brands',34],['Campaigns',46]];
  return (<div>
    <h1 className="text-3xl font-extrabold">Admin Dashboard</h1>
    <p className="mt-1 text-gray-500">Manage users, campaigns, categories and platform activity.</p>
    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Total users" value={adminUsers.length}/>
      <StatCard label="Pending review" value={pending}/>
      <StatCard label="Open campaigns" value="10"/>
      <StatCard label="Reports" value="2"/>
    </div>
    <div className="card mt-6 p-7">
      <h2 className="text-xl font-bold">Platform Activity</h2>
      <div className="mt-5 space-y-4">
        {bars.map(([label,value])=>(
          <div key={label}>
            <div className="flex justify-between text-sm font-semibold"><span>{label}</span><span>{value}</span></div>
            <div className="mt-1 h-3 overflow-hidden rounded-full bg-brand-100">
              <div className="h-full rounded-full bg-brand-500" style={{width:value+'%'}}/></div>
          </div>))}
      </div>
    </div></div>);
}
