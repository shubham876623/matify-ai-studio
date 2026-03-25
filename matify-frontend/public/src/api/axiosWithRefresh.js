// src/api/axiosWithRefresh.js
import axios from "axios";
import { createRoot } from "react-dom/client";
import { AuthModalProvider, useAuthModal } from "../utils/AuthModalContext";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000",
  withCredentials: true,
});

// Hook into context
let openLoginModal;
export const setLoginModalHandler = (handler) => {
  openLoginModal = handler;
};

// Request interceptor: attach token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err.response?.status === 401) {
      // clear tokens
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh");

      // 🚀 Instead of navigate('/login'), open login modal
      if (openLoginModal) {
        openLoginModal(true);
      }
    }
    return Promise.reject(err);
  }
);

export default api;
