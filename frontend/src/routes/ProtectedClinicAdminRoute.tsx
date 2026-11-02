// ProtectedRoute.jsx

import { useAuth } from "@/context/useAuth";
import type { User } from "@/types/auth";
import { UserRole } from "@/types/UsersTypes";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedClinicAdminRoute = () => {
  const { user }: { user: User | null }  = useAuth(); // Destructure whatever your AuthContext provides
  const location = useLocation();

  if (!user && user?.role !== UserRole.CLINIC_ADMIN) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  return <Outlet />;
};

export default ProtectedClinicAdminRoute;