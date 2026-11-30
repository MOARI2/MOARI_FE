// src/api/axios.js
// 모든 API 호출은 이 인스턴스 하나만 사용한다.

import axios from 'axios';
import { getAuthToken, removeAuthToken } from './authToken';

// 백엔드 authMiddleware가 "토큰이 만료됐거나 위조됨"일 때 보내는 코드
const INVALID_TOKEN_CODE = 'AUTH_4012';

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

// 토큰이 만료·위조된 경우: 저장된 로그인 정보를 지우고 로그인 페이지로 보낸다.
// 로그인 비밀번호 오류·인증번호 오류도 401이지만 코드가 달라서 여기서 처리하지 않는다.
apiClient.interceptors.response.use(
  (response) => response,

  (error) => {
    const status = error.response?.status;
    const code = error.response?.data?.error?.code;

    if (status === 401 && code === INVALID_TOKEN_CODE) {
      removeAuthToken();

      if (window.location.pathname !== '/login') {
        window.location.replace('/login');
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
