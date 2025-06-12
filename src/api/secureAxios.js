import axios from "axios";

const secureAxios = axios.create({
  baseURL: "http://localhost:5000/api",
});

secureAxios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default secureAxios;
