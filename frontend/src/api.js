import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8391/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("cargoToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("cargoToken");
      localStorage.removeItem("cargoManager");
    }

    return Promise.reject(error);
  }
);

export default api;
