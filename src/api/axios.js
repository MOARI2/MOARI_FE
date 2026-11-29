// src/api/axios.js
// 모든 API 호출은 이 인스턴스 하나만 사용한다.

import axios from 'axios';
import { getAuthToken } from './authToken';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,

  headers: {
    'Content-Type': 'application/json',
  },
});

// JWT 자동 첨부
apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => Promise.reject(error)
);

export default apiClient;
