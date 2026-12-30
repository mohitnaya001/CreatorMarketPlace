// ============================================================
// App.jsx — all routes of the application (React Router).
// BrowserRouter is used in main.jsx, so every page has a
// clean URL such as /signup, /login and /campaigns.
// ============================================================
import { Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout.jsx';
import DashboardLayout from './layouts/DashboardLayout.jsx';
// Public pages
import Home from './pages/Home.jsx';
import ExploreCreators from './pages/ExploreCreators.jsx';
import ExploreProfessionals from './pages/ExploreProfessionals.jsx';
import Services from './pages/Services.jsx';
import Campaigns from './pages/Campaigns.jsx';
import CampaignDetail from './pages/CampaignDetail.jsx';
import ProfileDetail from './pages/ProfileDetail.jsx';
import HowItWorks from './pages/HowItWorks.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Terms from './pages/Terms.jsx';
import NotFound from './pages/NotFound.jsx';
// Join / brief forms
import CreatorJoin from './pages/join/CreatorJoin.jsx';
import ProfessionalJoin from './pages/join/ProfessionalJoin.jsx';
import BrandJoin from './pages/join/BrandJoin.jsx';
import PostProject from './pages/PostProject.jsx';
import CreateCampaign from './pages/CreateCampaign.jsx';
// Creator dashboard
import Overview from './pages/dashboard/Overview.jsx';
import MyProfile from './pages/dashboard/MyProfile.jsx';
import Portfolio from './pages/dashboard/Portfolio.jsx';
import Applications from './pages/dashboard/Applications.jsx';
// Brand dashboard
import BrandOverview from './pages/brand/BrandOverview.jsx';
import BrandProjects from './pages/brand/BrandProjects.jsx';
import Shortlist from './pages/brand/Shortlist.jsx';
// Admin panel
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminUsers from './pages/admin/AdminUsers.jsx';
import AdminManage from './pages/admin/AdminManage.jsx';

export default function App() {
  return (
    <Routes>
      {/* Public website with navbar + footer */}
      <Route element={<PublicLayout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/explore/creators" element={<ExploreCreators/>}/>
        <Route path="/explore/professionals" element={<ExploreProfessionals/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/campaigns" element={<Campaigns/>}/>
        <Route path="/campaigns/:id" element={<CampaignDetail/>}/>
        <Route path="/profile/:id" element={<ProfileDetail/>}/>
        <Route path="/how-it-works" element={<HowItWorks/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/join/creator" element={<CreatorJoin/>}/>
        <Route path="/join/professional" element={<ProfessionalJoin/>}/>
        <Route path="/join/brand" element={<BrandJoin/>}/>
        <Route path="/post-project" element={<PostProject/>}/>
        <Route path="/create-campaign" element={<CreateCampaign/>}/>
        <Route path="/terms" element={<Terms/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Route>
      {/* Creator / professional dashboard (sidebar layout) */}
      <Route element={<DashboardLayout type="creator"/>}>
        <Route path="/dashboard" element={<Overview/>}/>
        <Route path="/dashboard/profile" element={<MyProfile/>}/>
        <Route path="/dashboard/portfolio" element={<Portfolio/>}/>
        <Route path="/dashboard/applications" element={<Applications/>}/>
      </Route>
      {/* Brand dashboard */}
      <Route element={<DashboardLayout type="brand"/>}>
        <Route path="/brand" element={<BrandOverview/>}/>
        <Route path="/brand/projects" element={<BrandProjects/>}/>
        <Route path="/brand/shortlist" element={<Shortlist/>}/>
      </Route>
      {/* Admin panel (demo) */}
      <Route element={<DashboardLayout type="admin"/>}>
        <Route path="/admin" element={<AdminDashboard/>}/>
        <Route path="/admin/users" element={<AdminUsers/>}/>
        <Route path="/admin/manage" element={<AdminManage/>}/>
      </Route>
    </Routes>
  );
}
