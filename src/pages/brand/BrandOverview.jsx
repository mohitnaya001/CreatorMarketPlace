// BrandOverview.jsx — brand dashboard home with demo stats.
import { Link } from 'react-router-dom';
import StatCard from '../../components/StatCard.jsx';
import CampaignCard from '../../components/CampaignCard.jsx';
import { getCampaigns } from '../../services/campaignService.js';
import { useApp } from '../../context/AppContext.jsx';
export default function BrandOverview(){
  const { shortlist } = useApp();
  return (<div>
    <h1 className="text-3xl font-extrabold">Brand Dashboard</h1>
    <p className="mt-1 text-gray-500">Manage campaigns, applicants and shortlisted talent.</p>
    <div className="mt-6 flex flex-wrap gap-3">
      <Link to="/post-project" className="btn">Post a Project</Link>
      <Link to="/create-campaign" className="btn-outline">Create Campaign</Link>
      <Link to="/explore/creators" className="btn-outline">Find Talent</Link>
    </div>
    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Active briefs" value="6"/>
      <StatCard label="Total applicants" value="84" hint="Updated today"/>
      <StatCard label="Shortlisted talent" value={shortlist.length}/>
      <StatCard label="Campaigns completed" value="3"/>
    </div>
    <h2 className="mt-10 text-2xl font-extrabold">Your Campaigns</h2>
    <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {getCampaigns().slice(0,3).map(c=><CampaignCard key={c.id} campaign={c}/>)}
    </div></div>);
}
