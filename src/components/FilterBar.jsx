// ============================================================
// FilterBar.jsx — search + filters + sort for Explore pages.
// Parent page owns the filter state; this component only
// shows the controls and reports changes.
// ============================================================
export default function FilterBar({ filters, setFilters, categories }) {
  const set = (key, value) => setFilters({ ...filters, [key]: value });
  // Clear all filters back to default values
  const clearAll = () => setFilters({ search:'', category:'all', platform:'all', budget:'all', location:'all', language:'all', availability:'all', sort:'relevance' });
  const active = Object.entries(filters).filter(([k,v]) => k!=='sort' && v && v!=='all');
  return (
    <div className="card p-4 sm:p-5">
      <div className="grid gap-3 md:grid-cols-4">
        <input className="input md:col-span-2" placeholder="Search name, skill, niche or keyword..." value={filters.search}
          onChange={e=>set('search',e.target.value)} aria-label="Search"/>
        <select className="input" value={filters.category} onChange={e=>set('category',e.target.value)} aria-label="Category">
          <option value="all">All categories</option>
          {categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select className="input" value={filters.sort} onChange={e=>set('sort',e.target.value)} aria-label="Sort">
          <option value="relevance">Sort: Relevance</option><option value="rating">Sort: Highest rated</option>
          <option value="price-low">Sort: Price low to high</option><option value="price-high">Sort: Price high to low</option>
        </select>
        <select className="input" value={filters.platform} onChange={e=>set('platform',e.target.value)} aria-label="Platform">
          <option value="all">All platforms</option><option>Instagram</option><option>YouTube</option><option>Remote</option><option>On-site</option>
        </select>
        <select className="input" value={filters.budget} onChange={e=>set('budget',e.target.value)} aria-label="Budget">
          <option value="all">Any budget</option><option value="5000">Under ₹5,000</option>
          <option value="10000">Under ₹10,000</option><option value="20000">Under ₹20,000</option>
        </select>
        <select className="input" value={filters.language} onChange={e=>set('language',e.target.value)} aria-label="Language">
          <option value="all">All languages</option><option>English</option><option>Hindi</option><option>Telugu</option><option>Tamil</option>
        </select>
        <select className="input" value={filters.availability} onChange={e=>set('availability',e.target.value)} aria-label="Availability">
          <option value="all">Any availability</option><option>Available</option><option>Busy</option>
        </select>
      </div>
      {/* Active filter chips + clear all button */}
      {active.length>0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {active.map(([k,v])=><button key={k} className="chip" onClick={()=>set(k,k==='search'?'':'all')}>{v} ✕</button>)}
          <button className="text-sm font-bold text-brand-600 underline" onClick={clearAll}>Clear all filters</button>
        </div>)}
    </div>
  );
}
