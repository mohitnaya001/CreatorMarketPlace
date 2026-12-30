// NotFound.jsx — 404 page for unknown routes.
import { Link } from 'react-router-dom';
export default function NotFound(){
  return (<main className="mx-auto max-w-3xl px-4 py-24 text-center">
    <p className="font-display text-7xl font-extrabold text-brand-500">404</p>
    <h1 className="mt-3 text-3xl font-extrabold">Page not found</h1>
    <p className="mt-2 text-gray-500">The page you are looking for does not exist or was moved.</p>
    <div className="mt-7 flex justify-center gap-3">
      <Link to="/" className="btn">Go to Homepage</Link>
      <Link to="/explore/creators" className="btn-outline">Explore Creators</Link>
    </div></main>);
}
