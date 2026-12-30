// ============================================================
// authService.js — login, signup and logout.
// Pages call these functions; they never call the API
// directly. Today mock results are returned. Backend team:
// replace the mock returns with real API calls, for example:
//   fetch(`${API_BASE}/signup`, { method: 'POST', ... })
//   fetch(`${API_BASE}/login`,  { method: 'POST', ... })
// ============================================================
import { API_BASE } from './api.js';

// Backend endpoints used by this service.
export const AUTH_ENDPOINTS = {
  signup: `${API_BASE}/signup`, // POST /v1/api/signup
  login: `${API_BASE}/login`, // POST /v1/api/login
  logout: `${API_BASE}/logout`, // POST /v1/api/logout
};

export const demoLogin = (email, role) => ({ ok: true, user: { name: 'CreatorHub User', email, role } });
export const demoSignup = (name, email, role) => ({ ok: true, user: { name, email, role } });
