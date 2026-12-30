// ============================================================
// AppContext.jsx — global demo state for the whole app.
// Holds: current role, shortlist, applications,
// collaboration requests, admin users and toast messages.
// Data resets on page refresh (frontend demo only).
// ============================================================
import { createContext, useContext, useState } from 'react';
import { getAllTalent } from '../services/creatorService.js';
import { getBrands } from '../services/campaignService.js';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  // Current demo role: creator, professional, brand or admin
  const [role, setRole] = useState('creator');
  const [user, setUser] = useState(null);
  // Shortlisted profile ids (brand feature)
  const [shortlist, setShortlist] = useState(['t2','t9']);
  // Applications submitted by the demo user
  const [applications, setApplications] = useState([
    { id:'a1', campaign:'Skincare Reel Campaign', status:'Under review', date:'Recently' },
    { id:'a2', campaign:'Protein UGC Videos', status:'Shortlisted', date:'Recently' },
  ]);
  // Collaboration requests sent / received
  const [collaborations, setCollaborations] = useState([
    { id:'co1', name:'Vikram Joshi', service:'Video Editing', status:'Pending', direction:'Received' },
  ]);
  // Admin user list — admin can approve / reject / suspend
  const [adminUsers, setAdminUsers] = useState(() =>
    [...getAllTalent(), ...getBrands()].map(u => ({ id:u.id, name:u.name, role:u.role||u.industry, status:u.status||'Approved' })));
  // Small toast message shown at the bottom of the screen
  const [toast, setToast] = useState('');
  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3200); };

  // Add or remove a profile from the shortlist
  const toggleShortlist = (id) => {
    setShortlist(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev,id]);
    showToast(shortlist.includes(id) ? 'Removed from shortlist.' : 'Added to shortlist.');
  };
  // Add a new application (from Apply modal)
  const addApplication = (campaign) => {
    setApplications(prev => [{ id:'a'+Date.now(), campaign, status:'Submitted', date:'Just now' }, ...prev]);
    showToast('Application submitted successfully.');
  };
  // Add a new collaboration request (from Collab modal)
  const addCollaboration = (name, service) => {
    setCollaborations(prev => [{ id:'co'+Date.now(), name, service, status:'Pending', direction:'Sent' }, ...prev]);
    showToast('Collaboration request sent.');
  };
  // Admin changes a user status
  const setUserStatus = (id, status) => {
    setAdminUsers(prev => prev.map(u => u.id===id ? {...u,status} : u));
    showToast('User status updated to ' + status + '.');
  };

  const value = { role,setRole,user,setUser,shortlist,toggleShortlist,applications,addApplication,
    collaborations,addCollaboration,adminUsers,setUserStatus,toast,showToast };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
