import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import { UserRole } from "@/types/UsersTypes";

const HOME_BY_ROLE: Record<UserRole, string> = {
  [UserRole.PATIENT]: "/dashboard/patient/search",
  [UserRole.CLINIC_ADMIN]: "/dashboard/clinic-admin",
  [UserRole.RECEPTION_EMPLOYEE]: "/dashboard/reception",
  [UserRole.DOCTOR]: "/dashboard/doctor",
  [UserRole.SUPER_ADMIN]: "/dashboard/super-admin",
};

// "/dashboard" → the home page of the logged-in user's role
export const DashboardRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={HOME_BY_ROLE[user.role] ?? "/"} replace />;
};
