import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/useAuth";

export const GuestRoute = () => {
  const { user, loading } = useAuth();

  // Wait until AuthContext checks the session
  if (loading) {
    return null;
  }

  // Already logged in? Go to dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  // Not logged in? Allow access to login/register
  return <Outlet />;
};
