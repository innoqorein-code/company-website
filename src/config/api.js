// API Configuration
// This file handles API endpoints for both development and production
// Set VITE_API_BASE_URL in .env file to override the default backend URL

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://company-backend-xzrc.onrender.com';

export const API_ENDPOINTS = {
  BASE_URL: API_BASE_URL,
  AUTH: `${API_BASE_URL}/api/auth`,
  ADMIN: `${API_BASE_URL}/api/admin`,
  INTERNSHIPS: `${API_BASE_URL}/api/internships`,
  CONTACTS: `${API_BASE_URL}/api/contacts`,
};

export default API_ENDPOINTS;

