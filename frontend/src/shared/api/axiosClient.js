import axios from 'axios';
import { apiBaseUrl } from './endpoints';

const axiosClient = axios.create({
  baseURL: apiBaseUrl(import.meta.env),
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
