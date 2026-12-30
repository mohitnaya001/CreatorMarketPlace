// Signup.jsx — choose a role, then go to onboarding form.
import { Link } from 'react-router-dom';
import FormPage from '../components/FormPage.jsx';
const roles=[
 ['Creator / Influencer','Grow with brand campaigns and UGC work.','/join/creator'],
 ['Creative Professional','Sell editing, design, AI and other services.','/join/professional'],
 ['Brand / Business','Post projects and hire creative talent.','/join/brand'],
];
export default function Signup(){
  return (<FormPage title="Join CreatorHub" subtitle="Choose how you want to use the platform."
    points={['Free onboarding','One person, multiple roles','Profile review flow included']}>
    <div className="space-y-4">
      {roles.map(([t,d,to])=>(
        <Link key={to} to={to} className="block rounded-3xl border border-line p-6 transition hover:border-brand-400 hover:bg-brand-50">
          <h2 className="text-xl font-bold">{t}</h2><p className="mt-1 text-gray-500">{d}</p>
          <p className="mt-3 font-bold text-brand-600">Continue →</p></Link>))}
      <p className="text-center text-sm text-gray-500">Already have an account? <Link to="/login" className="font-bold text-brand-600">Login</Link></p>
    </div></FormPage>);
}
