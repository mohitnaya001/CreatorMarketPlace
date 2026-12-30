// ============================================================
// creatorService.js — creators and creative professionals.
// Pages call these functions. Today they return mock data.
// Backend team: change only this file to call real APIs,
// for example:
//   return fetch(`${API_BASE}/creators`).then(r => r.json())
// ============================================================
import { API_BASE } from './api.js';
import { creators } from '../data/creators.js';
import { professionals } from '../data/professionals.js';

// Backend endpoints used by this service.
export const CREATOR_ENDPOINTS = {
  creators: `${API_BASE}/creators`, // GET /v1/api/creators
  professionals: `${API_BASE}/professionals`, // GET /v1/api/professionals
  profileById: (id) => `${API_BASE}/creators/${id}`, // GET /v1/api/creators/:id
};

export const getCreators = () => creators;
export const getProfessionals = () => professionals;
export const getAllTalent = () => [...creators, ...professionals];
export const getProfileById = (id) => getAllTalent().find((profile) => profile.id === id);
