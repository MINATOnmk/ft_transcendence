// ProtectedRoute.jsx
import { useAuth } from "@/context/AuthContext";
import { Navigate, Outlet, useLocation } from "react-router-dom";


const ProtectedRoute = () => {
  const { user, loading } : any = useAuth(); // Destructure whatever your AuthContext provides
  const location = useLocation();
  
  // 1. Handle loading state (prevents redirecting while verifying token/session)
  if (loading) {
    return <div>Loading...</div>; // Replace with your Loading Spinner or Skeleton component
  }

  // 2. Check if user exists / is authenticated
  console.log("Protected Route --> ")
  console.log(user);
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 3. Render child routes if authenticated
  return <Outlet />;
};

export default ProtectedRoute;