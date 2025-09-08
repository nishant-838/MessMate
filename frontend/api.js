import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // Your backend URL
  withCredentials: true, // include cookies if you use sessions/JWT cookies
});

export default api;
