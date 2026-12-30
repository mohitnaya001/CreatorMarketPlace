// Shortlist.jsx — talent saved by the brand (heart button).
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import { getAllTalent } from '../../services/creatorService.js';
import ProfileCard from '../../components/ProfileCard.jsx';
export default function Shortlist(){
  const { shortlist } = useApp();
  const list=getAllTalent().filter(p=>shortlist.includes(p.id));
  return (<div>
    <h1 className="text-3xl font-extrabold">Shortlisted Talent</h1>
    <p className="mt-1 text-gray-500">Profiles you saved with the heart button.</p>
    {list.length===0
      ? <div className="card mt-6 p-12 text-center">
          <h2 className="text-xl font-bold">Your shortlist is empty</h2>
          <p className="mt-1 text-gray-500">Save creators and professionals to compare them here.</p>
          <Link to="/explore/creators" className="btn mt-5">Explore Creators</Link></div>
      : <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(p=><ProfileCard key={p.id} profile={p}/>)}</div>}
  </div>);
}
