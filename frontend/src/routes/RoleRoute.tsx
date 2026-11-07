import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import { UserRole } from "@/types/UsersTypes";

interface RoleRouteProps {
  allowedRoles: UserRole;
}

export const RoleRoute = ({ allowedRoles }: RoleRouteProps) => {
  const { user } = useAuth();

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  
//   console.log("     Protected Route --> ");
//   console.log(user);

  return <Outlet />;
};
