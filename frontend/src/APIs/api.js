import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // your backend address
  withCredentials: true,            // send and receive cookies
});

export default api;