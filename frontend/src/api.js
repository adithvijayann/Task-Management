import axios from "axios";

const DEFAULT_BASE_URL =
  process.env.NODE_ENV === "production"
    ? "https://task-management-1-k4d0.onrender.com/api"
    : "http://localhost:5000/api";

const BASE_URL = process.env.REACT_APP_API_URL || DEFAULT_BASE_URL;

const API = axios.create({ baseURL: BASE_URL });

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    localStorage.removeItem("user");
    return null;
  }
};

API.interceptors.request.use((config) => {
  const user = getStoredUser();
  if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
  return config;
});

export default API;
