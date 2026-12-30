// ============================================================
// Footer.jsx — website footer.
// Logo + tagline, then link columns (2 columns on
// phone, 4 columns on desktop) and a small help card.
// All links are kept in one list, so the backend team can
// change any route from a single place.
// ============================================================
import { Link } from 'react-router-dom';

const columns = [
  {
    title: 'Explore',
    links: [
      ['Creators', '/explore/creators'],
      ['Professionals', '/explore/professionals'],
      ['Services', '/services'],
      ['Campaigns', '/campaigns'],
    ],
  },
  {
    title: 'For Brands',
    links: [
      ['Post a Project', '/post-project'],
      ['Create Campaign', '/create-campaign'],
      ['Brand Dashboard', '/brand'],
      ['Join as Brand', '/join/brand'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['How It Works', '/how-it-works'],
      ['Admin Panel', '/admin'],
      ['Terms & Privacy', '/terms'],
    ],
  },
];

const socials = ['IG', 'X', 'YT', 'IN'];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Link columns — 2 on phone, 4 on desktop */}
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="font-bold">{column.title}</h4>
              <span className="mt-1 block h-0.5 w-8 rounded-full bg-brand-300" />
              <ul className="mt-4 space-y-2.5 text-sm text-gray-600">
                {column.links.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} className="transition hover:text-brand-600">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Help card */}
          <div className="rounded-3xl bg-brand-50 p-5">
            <p className="font-bold">Need help?</p>
            <p className="mt-1 break-all text-sm text-gray-600">support@creatorhub.com</p>
            <a
              href="mailto:support@creatorhub.com"
              className="mt-3 inline-flex rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-200"
            >
              Contact Us →
            </a>
          </div>
        </div>

        {/* Social icons */}
        <div className="mt-12 flex justify-center gap-3">
          {socials.map((label) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              onClick={(e) => e.preventDefault()}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-xs font-extrabold text-brand-600 transition hover:bg-brand-500 hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      <p className="border-t border-line py-4 text-center text-xs text-gray-400">
        © 2026 CreatorHub. All rights reserved. Made for creators &amp; brands.
      </p>
    </footer>
  );
}