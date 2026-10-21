import AuthLayout from "@/components/UI/AuthLayout";
import TwoFactorForm from "@/components/UI/TwoFactorForm";
import { Navigate, useLocation } from "react-router-dom";


export default function TwoFactorPage() {
    const location = useLocation();

    const tempToken = location.state?.tempToken;

    if (!tempToken) {
        return <Navigate to="/login" replace />;
  }
  return (
    <AuthLayout>
      <TwoFactorForm tempToken={tempToken}/>
    </AuthLayout>
  );
}