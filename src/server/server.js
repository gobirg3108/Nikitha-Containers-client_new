import { apiUrl, imageUrl } from "./endpoints";
import axios from "axios";

const server = axios.create({
  imageURL: imageUrl,
  baseURL: apiUrl,
});

server.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default server;
