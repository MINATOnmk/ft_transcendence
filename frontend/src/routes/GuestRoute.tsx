import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/useAuth";

export const GuestRoute = () => {
  const { user, loading } = useAuth();

  // Wait until AuthContext checks the session
  if (loading) {
    return null;
  }

  // if you are logged in, go to dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  // if you are not logged in, go to the requested page
  return <Outlet />;
};
