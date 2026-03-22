import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3690',
  headers: { 'Content-Type': 'application/json' },
});

// ========== REQUEST INTERCEPTOR ==========
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['x-token'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ========== RESPONSE INTERCEPTOR ==========
export const attachInterceptors = (logoutWithAlert) => {
  api.interceptors.response.use(
    (res) => res,
    (error) => {
      const status = error?.response?.status;
      const message = error?.response?.data?.message?.toLowerCase() || "";

      if (status === 401 || message.includes('token')) {
        logoutWithAlert && logoutWithAlert();
        return Promise.reject(error);
      }
      return Promise.reject(error);
    }
  );
};

export default api;
