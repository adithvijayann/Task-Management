// import axios from "axios";

// const API = axios.create({ baseURL: "http://localhost:5000/api" });

// API.interceptors.request.use((config) => {
//   const user = JSON.parse(localStorage.getItem("user"));
//   if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
//   return config;
// });

// export default API;



import axios from "axios";

// Use Render backend URL in production
const BASE_URL =
  process.env.NODE_ENV === "production"
    ? "https://task-management-1-k4d0.onrender.com/api" // your Render URL
    : "http://localhost:5000/api";

const API = axios.create({ baseURL: BASE_URL });

API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
  return config;
});

export default API;
