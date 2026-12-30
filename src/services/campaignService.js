// ============================================================
// campaignService.js — campaigns, projects and brands.
// Pages call these functions. Today they return mock data.
// Backend team: change only this file to call real APIs,
// for example:
//   return fetch(`${API_BASE}/campaigns`).then(r => r.json())
// ============================================================
import { API_BASE } from './api.js';
import { campaigns } from '../data/campaigns.js';
import { brands } from '../data/brands.js';

// Backend endpoints used by this service.
export const CAMPAIGN_ENDPOINTS = {
  campaigns: `${API_BASE}/campaigns`, // GET /v1/api/campaigns
  campaignById: (id) => `${API_BASE}/campaigns/${id}`, // GET /v1/api/campaigns/:id
  brands: `${API_BASE}/brands`, // GET /v1/api/brands
};

export const getCampaigns = () => campaigns;
export const getCampaignById = (id) => campaigns.find((campaign) => campaign.id === id);
export const getBrands = () => brands;
