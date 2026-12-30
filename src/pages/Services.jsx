// Services.jsx — all 10 service categories with links.
import { Link } from 'react-router-dom';
import { categories } from '../data/categories.js';
export default function Services(){
  return (<main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <h1 className="text-4xl font-extrabold">Services & Categories</h1>
    <p className="mt-2 text-gray-500">Choose a category to discover talented creators and professionals.</p>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((c,i)=>(
        <Link key={c.id} to={i<2?'/explore/creators':'/explore/professionals'} className="card p-7 hover:-translate-y-1">
          <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-brand-100 text-2xl text-brand-600">{c.icon}</span>
          <h2 className="mt-4 text-xl font-bold">{c.name}</h2>
          <p className="mt-1 text-gray-500">{c.desc}</p>
          <p className="mt-4 font-bold text-brand-600">Explore talent →</p>
        </Link>))}
    </div></main>);
}
