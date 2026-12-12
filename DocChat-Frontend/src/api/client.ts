import axios from 'axios';

// When using Vite proxy, baseURL is empty so requests route through localhost:5173/api and /chat
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Accept': 'application/json',
  },
});

export default apiClient;
