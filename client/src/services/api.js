import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "https://mern-auth-system-dxvw.onrender.com/api",
});

// Add token to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) {
    req.headers.Authorization = `Bearer ${token}`
  }
  return req
})

export default API;