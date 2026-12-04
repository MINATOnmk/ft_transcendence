import api from "../APIs/api.js";

export const authService = {
  login: (data) => api.post("/auth/login", data).then((r) => r.data),
  register: (data) => api.post("/auth/register", data).then((r) => r.data),
  logout: () => api.post("/auth/logout"),
  me: () => api.get("/auth/me").then((r) => r.data),
  session: () => api.get("/auth/session").then((r) => r.data.user),
  forgotPassword: (email) => api.post("/auth/forgot-password", { email }),
  resetPassword: (data) =>
    api.post("/auth/reset-password", data),
  verifyTwoFactor: (data) =>
    api.post("/auth/2fa/verify", data).then((r) => r.data),
};

export function getErrorMessage(
  error,
  fallback = "Something went wrong. Please try again.",
) {
  // The server responded with an HTTP error.
  const data = error?.response?.data;

  if (data?.message) {
    return Array.isArray(data.message) ? data.message[0] : data.message;
  }

  // The request was sent, but no response was received.
  if (error?.request && !error?.response) {
    return "Unable to connect to the server. Please try again.";
  }

  // Something else went wrong.
  return fallback;
}