import axios from 'axios';
import API_ENDPOINTS from '../config/api.js';

// Admin Functions
export const getAdminToken = () => {
  return localStorage.getItem('adminToken');
};

export const getAdminData = () => {
  const adminData = localStorage.getItem('adminData');
  return adminData ? JSON.parse(adminData) : null;
};

export const isAdminAuthenticated = () => {
  return !!getAdminToken();
};

export const logoutAdmin = () => {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminData');
};

// User Functions
export const getUserToken = () => {
  return localStorage.getItem('userToken');
};

export const getUserData = () => {
  const userData = localStorage.getItem('userData');
  return userData ? JSON.parse(userData) : null;
};

export const isUserAuthenticated = () => {
  return !!getUserToken();
};

export const logoutUser = () => {
  localStorage.removeItem('userToken');
  localStorage.removeItem('userData');
};

// Get axios instance with auth header (for user)
export const getAuthAxios = () => {
  const token = getUserToken();
  const instance = axios.create({
    baseURL: `${API_ENDPOINTS.BASE_URL}/api`,
    headers: {
      'Authorization': token ? `Bearer ${token}` : ''
    }
  });
  return instance;
};

// Get axios instance with admin auth header
export const getAdminAuthAxios = () => {
  const token = getAdminToken();
  const instance = axios.create({
    baseURL: `${API_ENDPOINTS.BASE_URL}/api`,
    headers: {
      'Authorization': token ? `Bearer ${token}` : ''
    }
  });
  return instance;
};

