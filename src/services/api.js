// ============================================================
// api.js — central backend API configuration.
// Every service file imports API_BASE from here, so the
// backend team changes the API address in only one place.
//
// API structure (version 1):
//   POST /v1/api/signup     -> create a new account
//   POST /v1/api/login      -> log in an existing user
//   POST /v1/api/logout     -> log out the current user
//   GET  /v1/api/creators   -> list creators / influencers
//   GET  /v1/api/professionals -> list creative professionals
//   GET  /v1/api/campaigns  -> list campaigns and projects
//   GET  /v1/api/brands     -> list brands
//
// Today the services return local mock data. When the real
// backend is ready, replace the mock returns with fetch()
// calls using these endpoints. Pages do not change.
// ============================================================

// Base path for every backend API call.
export const API_BASE = '/v1/api';
