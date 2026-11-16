import axios from "axios";


const BASE_URL="http://localhost:3000"

const api = axios.create({
  baseURL: "http://localhost:3000", // your backend address
  withCredentials: true,            // send and receive cookies
});

// Watch API responses
api.interceptors.response.use(
  (response) => {
    // If the request succeeds, return the response
    // console.log("Request succeeded:", response.config.url);
    return response;
  },

  async (error) => {
    // console.log("Request failed:", error.response?.status);
    // Get the request that failed
    const originalRequest = error.config;

    // If the error is not 401, don't refresh
    if (error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // Don't retry login or refresh requests
    if (
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/login") ||
      originalRequest.url?.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    // Remember that we already tried this request
    originalRequest._retry = true;

    try {
      // Ask the backend for a new access token
      console.log("refresh token");
      await axios.post(
        `${BASE_URL}/auth/refresh`,
        {},
        { withCredentials: true }
      );

      // Repeat the original request
      return api(originalRequest);

    } catch (refreshError) {
      // Refresh failed: the session is no longer valid
      window.dispatchEvent(new Event("auth:session-expired"));

      return Promise.reject(refreshError);
    }
  }
);


export default api;