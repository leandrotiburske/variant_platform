import axios from "axios";

const api_platform = axios.create({
  baseURL: "http://localhost:8080",
});

api_platform.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const api_engine = axios.create({
  baseURL: "http://localhost:8000",
});

api_engine.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default {
  api_platform,
  api_engine,
};