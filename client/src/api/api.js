import axios from "axios";

// Change this to your deployed backend URL in production
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Attach admin token automatically if logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const res = await api.post("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data.url; // relative path e.g /uploads/xyz.png
};

// Helper to build the full URL for a stored file path
export const getFileUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  const base = API_BASE_URL.replace("/api", "");
  return `${base}${path}`;
};

export default api;
