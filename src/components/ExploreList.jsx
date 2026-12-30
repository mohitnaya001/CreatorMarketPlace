// ============================================================
// ExploreList.jsx — shared list logic for Explore Creators
// and Explore Professionals pages (search, filter, sort).
// ============================================================
import { useMemo, useState } from 'react';
import FilterBar from './FilterBar.jsx';
import ProfileCard from './ProfileCard.jsx';
import { categories } from '../data/categories.js';

export default function ExploreList({ title, subtitle, profiles }) {
  const [filters, setFilters] = useState({ search:'', category:'all', platform:'all', budget:'all', location:'all', language:'all', availability:'all', sort:'relevance' });
  // Apply all filters, then sorting
  const result = useMemo(() => {
    let list = profiles.filter(p => {
      const text = (p.name+' '+p.role+' '+p.skills.join(' ')+' '+p.location).toLowerCase();
      return text.includes(filters.search.toLowerCase())
        && (filters.category==='all' || p.category===filters.category)
        && (filters.platform==='all' || p.platform===filters.platform)
        && (filters.budget==='all' || p.rate <= Number(filters.budget))
        && (filters.language==='all' || p.languages.includes(filters.language))
        && (filters.availability==='all' || p.availability===filters.availability);
    });
    if (filters.sort==='rating') list=[...list].sort((a,b)=>b.rating-a.rating);
    if (filters.sort==='price-low') list=[...list].sort((a,b)=>a.rate-b.rate);
    if (filters.sort==='price-high') list=[...list].sort((a,b)=>b.rate-a.rate);
    return list;
  }, [profiles, filters]);
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
      <p className="mt-2 text-gray-500">{subtitle}</p>
      <div className="mt-6"><FilterBar filters={filters} setFilters={setFilters} categories={categories}/></div>
      <p className="mt-6 text-sm font-semibold text-gray-500">{result.length} profile(s) found</p>
      {/* Empty state when no profile matches */}
      {result.length===0 ? (
        <div className="card mt-4 p-12 text-center">
          <p className="text-4xl">◎</p><h2 className="mt-3 text-xl font-bold">No profiles found</h2>
          <p className="mt-1 text-gray-500">Please try different keywords or clear the filters.</p>
        </div>
      ) : (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {result.map(p=><ProfileCard key={p.id} profile={p}/>)}
        </div>)}
    </main>
  );
}
