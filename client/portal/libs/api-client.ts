import axios from "axios";

export const apiClient = axios.create({
  baseURL: process.env.NUXT_PUBLIC_API_BASE ?? "http://localhost:8080", 
  headers: {
    "Content-Type": "application/json",
  },
  // optional: send cookies if backend needs them
  withCredentials: true,
});