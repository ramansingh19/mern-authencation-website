import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const storedSession = localStorage.getItem("auth-session");
  if (storedSession) {
    try {
      const { token } = JSON.parse(storedSession);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      localStorage.removeItem("auth-session");
    }
  }
  return config;
});

export const getApiError = (error, fallback) =>
  error.response?.data?.message || fallback;

export default api;
