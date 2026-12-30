# CreatorHub — Creator, Influencer & Creative Services Marketplace

Frontend project built with **React + Vite + Tailwind CSS + React Router DOM**.
White + baby pink theme, mobile-first responsive design, bento sections and a glass header.

> Profiles, brands and campaigns currently come from local mock data
> in `src/data/`. The backend team connects real APIs through
> `src/services/` — see the API structure section below.

## How to run

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Routes (24 screens + extras)

| Route | Screen |
|---|---|
| `/` | Home |
| `/explore/creators` | Explore Creators |
| `/explore/professionals` | Explore Professionals |
| `/services` | Services / Categories |
| `/campaigns` | Campaigns & Projects |
| `/campaigns/:id` | Campaign Detail + Apply |
| `/profile/:id` | Profile Detail (portfolio, services, about) |
| `/how-it-works` | How It Works + FAQ + Contact |
| `/login` `/signup` | Login / Signup with role select |
| `/join/creator` | Creator onboarding |
| `/join/professional` | Professional onboarding |
| `/join/brand` | Brand onboarding |
| `/post-project` | Post a Project |
| `/create-campaign` | Create Campaign |
| `/dashboard` | Creator dashboard overview |
| `/dashboard/profile` | My Profile (edit) |
| `/dashboard/portfolio` | Portfolio & Services manager |
| `/dashboard/applications` | Applications, collaborations, notifications |
| `/brand` | Brand dashboard overview |
| `/brand/projects` | Brand projects & applicants |
| `/brand/shortlist` | Shortlisted talent |
| `/admin` | Admin dashboard |
| `/admin/users` | Admin users (approve / reject / suspend) |
| `/admin/manage` | Admin campaigns, categories, reports, featured |
| `/terms` | Terms, Privacy & Guidelines |
| `*` | 404 Not Found |

BrowserRouter is used, so every page has a clean URL such as
`/signup`, `/login` and `/explore/creators` — no hashtag (`#`) in the URL.

### SPA fallback (important for production)

Because routing happens in the browser, the hosting server must return
`index.html` for every route, otherwise refreshing on `/signup` gives a
404 error. Ready-made configuration is included:

- **Netlify:** `public/_redirects` (`/*  /index.html  200`)
- **Vercel:** `vercel.json` (rewrite all routes to `/index.html`)
- **Nginx:** add `try_files $uri $uri/ /index.html;` in the server block
- **Apache:** add a rewrite rule sending unknown paths to `index.html`

Vite's dev and preview servers handle this automatically.

## Folder guide (for the backend team)

```
src/
  data/        Mock data only (creators, professionals, brands,
               campaigns, categories, notifications)
  services/    Data access layer. Pages call services, never APIs
               directly. api.js holds API_BASE = '/v1/api'.
               Replace mock returns with fetch() calls here.
  context/     AppContext: role switcher, shortlist, applications,
               collaborations, admin users, toast messages.
  components/  Reusable UI: Navbar, Footer, BottomNav, ProfileCard,
               CampaignCard, FilterBar, StatusBadge, modals/.
  layouts/     PublicLayout (navbar/footer), DashboardLayout (sidebar).
  pages/       One screen = one file. Subfolders: join/, dashboard/,
               brand/, admin/.
  utils/       validation.js — shared form validation helpers.
```

## Backend API structure

All API calls use one base path, defined in `src/services/api.js`:

```js
export const API_BASE = '/v1/api';
```

| Method | Endpoint | Used for |
|---|---|---|
| POST | `/v1/api/signup` | Create a new account |
| POST | `/v1/api/login` | Log in an existing user |
| POST | `/v1/api/logout` | Log out the current user |
| GET | `/v1/api/creators` | List creators / influencers |
| GET | `/v1/api/creators/:id` | One creator profile |
| GET | `/v1/api/professionals` | List creative professionals |
| GET | `/v1/api/campaigns` | List campaigns and projects |
| GET | `/v1/api/campaigns/:id` | One campaign / project |
| GET | `/v1/api/brands` | List brands |

## How to connect a real backend later

1. Keep page and component files unchanged.
2. In `src/services/creatorService.js`, replace mock returns with API calls,
   for example ``fetch(`${API_BASE}/creators`).then(r => r.json())``.
3. Do the same in `campaignService.js` and `authService.js`
   (`/v1/api/signup`, `/v1/api/login`, `/v1/api/logout`).
4. Form field names already match natural backend field names
   (`name`, `email`, `budget`, `deadline`, `location`, etc.).
5. Move local state from `AppContext` to server state as needed.
