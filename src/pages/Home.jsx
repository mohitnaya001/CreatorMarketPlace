// ============================================================
// Home.jsx — homepage.
// Sections: hero + search, category bento grid, featured
// creators, how it works (brands / creators), campaigns,
// trust points and FAQ. All numbers are labelled demo.
// ============================================================
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { categories } from '../data/categories.js';
import { getCreators, getProfessionals } from '../services/creatorService.js';
import { getCampaigns } from '../services/campaignService.js';
import ProfileCard from '../components/ProfileCard.jsx';
import CampaignCard from '../components/CampaignCard.jsx';

export default function Home() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  // Search button goes to Explore page
  const search = (e) => { e.preventDefault(); navigate('/explore/creators'); };
  return (
    <main>
      {/* ---------- Hero section ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-100 via-brand-50 to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div className="fade-up">
            <span className="chip">Creator & Creative Services Marketplace</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">
              Discover. Collaborate.<br/><span className="text-brand-500">Create. Earn.</span>
            </h1>
            <p className="mt-4 max-w-lg text-lg text-gray-600">
              Brands find influencers, UGC creators, editors and designers in one place.
              Creators find campaigns, build teams and grow together.
            </p>
            {/* Search bar */}
            <form onSubmit={search} className="mt-7 flex rounded-full border border-line bg-white p-1.5 shadow-soft">
              <input className="w-full bg-transparent px-4 outline-none" placeholder="Search creators, editors, skills..."
                value={query} onChange={e=>setQuery(e.target.value)} aria-label="Search talent"/>
              <button className="btn shrink-0 px-6 py-2.5">Search</button>
            </form>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/explore/creators" className="btn">Find Talent</Link>
              <Link to="/signup" className="btn-outline">Join as Creator</Link>
              <Link to="/post-project" className="btn-outline">Post a Project</Link>
            </div>
          </div>
          {/* Hero bento collage */}
          <div className="grid grid-cols-2 gap-4">
            <img className="h-64 w-full rounded-4xl object-cover shadow-soft" alt="Creator recording a video"
              src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80"/>
            <div className="space-y-4">
              <div className="rounded-4xl bg-brand-500 p-5 text-white shadow-soft">
                <p className="font-display text-2xl font-extrabold">10 Categories</p>
                <p className="text-sm text-white/85">From influencers to AI content creators.</p>
              </div>
              <img className="h-36 w-full rounded-4xl object-cover shadow-soft" alt="Designer working"
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80"/>
            </div>
            <div className="rounded-4xl border border-line bg-white p-5 shadow-card">
              <p className="font-bold">★ Trusted ratings</p><p className="text-sm text-gray-500">Verified profiles with clear pricing.</p>
            </div>
            <img className="h-36 w-full rounded-4xl object-cover shadow-soft" alt="Video production"
              src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80"/>
          </div>
        </div>
      </section>

      {/* ---------- Category bento grid ---------- */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-extrabold">Explore by Category</h2>
        <p className="mt-1 text-gray-500">Every creative service, managed in one marketplace.</p>
        <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((c,i)=>(
            <Link key={c.id} to={i<2?'/explore/creators':'/explore/professionals'}
              className={`card p-5 hover:-translate-y-1 ${i===0?'bg-brand-500 text-white md:col-span-2':''}`}>
              <span className="text-2xl">{c.icon}</span>
              <h3 className="mt-2 font-bold leading-snug">{c.name}</h3>
              <p className={`mt-1 text-sm ${i===0?'text-white/85':'text-gray-500'}`}>{c.desc}</p>
            </Link>))}
        </div>
      </section>

      {/* ---------- Featured creators ---------- */}
      <section className="bg-brand-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between">
            <div><h2 className="text-3xl font-extrabold">Featured Creators</h2>
            <p className="mt-1 text-gray-500">Handpicked creators ready for your next campaign.</p></div>
            <Link to="/explore/creators" className="font-bold text-brand-600">View all →</Link>
          </div>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {getCreators().slice(0,4).map(p=><ProfileCard key={p.id} profile={p}/>)}
          </div>
          <h2 className="mt-14 text-3xl font-extrabold">Featured Professionals</h2>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {getProfessionals().slice(0,4).map(p=><ProfileCard key={p.id} profile={p}/>)}
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div className="rounded-4xl bg-brand-100 p-8">
          <h2 className="text-2xl font-extrabold">For Brands</h2>
          <ol className="mt-4 space-y-3 font-medium">
            <li>1. Post a project or create a campaign.</li>
            <li>2. Review applications and shortlist talent.</li>
            <li>3. Confirm deliverables and start the work.</li>
          </ol>
          <Link to="/create-campaign" className="btn mt-6">Create Campaign</Link>
        </div>
        <div className="rounded-4xl border border-line bg-white p-8 shadow-card">
          <h2 className="text-2xl font-extrabold">For Creators & Professionals</h2>
          <ol className="mt-4 space-y-3 font-medium">
            <li>1. Create your profile and portfolio.</li>
            <li>2. Apply to campaigns that match your skills.</li>
            <li>3. Collaborate, deliver and earn.</li>
          </ol>
          <Link to="/join/creator" className="btn-outline mt-6">Join as Creator</Link>
        </div>
      </section>

      {/* ---------- Example campaigns ---------- */}
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-extrabold">Open Campaigns & Projects</h2>
          <Link to="/campaigns" className="font-bold text-brand-600">View all →</Link>
        </div>
        <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {getCampaigns().slice(0,3).map(c=><CampaignCard key={c.id} campaign={c}/>)}
        </div>
      </section>

      {/* ---------- Trust + FAQ ---------- */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div className="card p-8">
          <h2 className="text-2xl font-extrabold">Trust & Safety</h2>
          <ul className="mt-4 space-y-3 text-gray-600">
            <li>✓ Clear deliverables before work starts.</li>
            <li>✓ Verified badges on profiles.</li>
            <li>✓ Transparent pricing and timelines.</li>
            <li>✓ Secure collaboration from brief to delivery.</li>
          </ul>
        </div>
        <div className="card p-8">
          <h2 className="text-2xl font-extrabold">Frequently Asked Questions</h2>
          {[['How do I get started?','Create your account, complete your profile and start discovering talent or campaigns.'],
            ['Can brands post campaigns?','Yes. Brands can post a project or create a campaign in a few simple steps.'],
            ['How does payment work?','Choose a package and pay securely through UPI, card or wallet.']].map(([q,a])=>(
            <details key={q} className="mt-3 rounded-2xl bg-brand-50 p-4">
              <summary className="cursor-pointer font-bold">{q}</summary><p className="mt-1 text-sm text-gray-600">{a}</p>
            </details>))}
        </div>
      </section>
    </main>
  );
}
