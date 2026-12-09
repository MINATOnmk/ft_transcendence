import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,   // send and receive cookies
});

export const SESSION_EXPIRED_EVENT = "auth:session-expired";

let refreshPromise = null;

export function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = axios
      .post(`/api/auth/refresh`, {}, { withCredentials: true })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

// Watch API responses
api.interceptors.response.use(
  (response) => {
    // If the request succeeds, return the response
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
      originalRequest.url?.includes("/auth/refresh") ||
      originalRequest.url?.includes("/auth/2fa/verify") 
    ) {
      return Promise.reject(error);
    }

    // Remember that we already tried this request
    originalRequest._retry = true;

    try {
      // Ask the backend for a new access token
      // (shared with any other request that failed at the same time)
      await refreshSession();

      // Repeat the original request
      return api(originalRequest);

    } catch (refreshError) {
      // Refresh failed: the session is no longer valid
      window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));

      return Promise.reject(refreshError);
    }
  }
);


export default api;
