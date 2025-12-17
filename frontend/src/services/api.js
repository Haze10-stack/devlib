// src/services/api.js
import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // ← ADD THIS: Sends cookies with every request
  headers: {
    'Content-Type': 'application/json',
  },
});

// REMOVE the request interceptor completely - sessions use cookies, not Authorization headers

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Session expired or invalid
      localStorage.removeItem('user'); // Remove 'token' since we don't use it
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;