import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const createShortUrl = (data) => API.post("/shorten", data);
export const getStats = (code) => API.get(`/${code}/stats`);
export const deleteUrl = (code) => API.delete(`/${code}`);
export const updateUrl = (code, data) => API.put(`/${code}`, data);
export const getAllUrls = () => API.get(`/urls`);
