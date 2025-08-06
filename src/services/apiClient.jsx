import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:5027/api",   //import.meta.env.VITE_API_URL ||
  headers: {
    "Content-Type": "multipart/form-data",
  }
})

export default apiClient;