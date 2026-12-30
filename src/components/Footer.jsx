// Footer.jsx — website footer with useful links.
import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-brand-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <p className="font-display text-xl font-extrabold">Creator<span className="text-brand-500">Hub</span></p>
          <p className="mt-2 text-sm text-gray-500">One platform. Every creative possibility.<br/>Discover. Collaborate. Create. Earn.</p>
          <p className="chip mt-3">Discover · Collaborate · Create</p>
        </div>
        <div><h4 className="font-bold">Explore</h4><ul className="mt-3 space-y-2 text-sm text-gray-600">
          <li><Link to="/explore/creators">Creators</Link></li><li><Link to="/explore/professionals">Professionals</Link></li>
          <li><Link to="/services">Services</Link></li><li><Link to="/campaigns">Campaigns</Link></li></ul></div>
        <div><h4 className="font-bold">For Brands</h4><ul className="mt-3 space-y-2 text-sm text-gray-600">
          <li><Link to="/post-project">Post a Project</Link></li><li><Link to="/create-campaign">Create Campaign</Link></li>
          <li><Link to="/brand">Brand Dashboard</Link></li><li><Link to="/join/brand">Join as Brand</Link></li></ul></div>
        <div><h4 className="font-bold">Company</h4><ul className="mt-3 space-y-2 text-sm text-gray-600">
          <li><Link to="/how-it-works">How It Works</Link></li><li><Link to="/dashboard">Creator Dashboard</Link></li>
          <li><Link to="/admin">Admin Panel</Link></li><li><Link to="/terms">Terms & Privacy</Link></li></ul></div>
      </div>
      <p className="border-t border-line py-4 text-center text-xs text-gray-400">© 2026 CreatorHub. One platform. Every creative possibility.</p>
    </footer>
  );
}
