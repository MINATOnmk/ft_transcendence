import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "../components/layouts/PublicLayout.js";
import DashboardLayout from "../components/layouts/DashboardLayout.js";
import LandingPage from "../pages/LandingPage.js";
import OverviewClinicAdmin from "../pages/clinicAdmin/Overview.js";
import ClinicPage from "../pages/clinicAdmin/Clinic.js";
import StaffPage from "../pages/clinicAdmin/Staff.js";
import WorkingHours from "../pages/clinicAdmin/WorkingHours.js";
import LoginPage from "../pages/Auth/LoginPage.js";
import RegisterPage from "../pages/Auth/RegisterPage.js";
import ForgotPasswordPage from "../pages/Auth/ForgotPasswordPage.js";
import ResetPasswordPage from "../pages/Auth/ResetPasswordPage.js";
import SearchPage from "@/pages/searchDocor/SearchPage.js";
import ProtectedRoute from "./ProtectedRoute.js";
import TwoFactorPage from "@/pages/Auth/TwoFactorPage.js";
import DoctorProfilePage from "../pages/DoctorProfile/DoctorProfilePages.tsx";
import { RoleRoute } from "./RoleRoute.tsx";
import { DashboardRedirect } from "./DashboardRedirect.tsx";
import Settings from "@/pages/clinicAdmin/SettingPage.tsx";
import { UserRole } from "@/types/UsersTypes.ts";
import PatientSettings from "@/pages/patient/PatientSettings.tsx";
import MyAppointments from "@/pages/patient/MyAppointments.tsx";
import Overview from "@/pages/super-user/Overview.tsx";
import Clinics from "@/pages/super-user/clinics.tsx";
import Admins from "@/pages/super-user/Admins.tsx";
import Profile from "@/pages/super-user/Profile.tsx";
import { GuestRoute } from "./GuestRoute.tsx";
import NotFound from "@/pages/NotFoundPage.tsx";
import ReceptionOverview from "@/pages/reception/Overview";
import PrivacyPolicy from "@/pages/PrivacyPolicy.tsx";
import TermsOfService from "@/pages/TermsOfService.tsx";

const routes = createBrowserRouter([
  {
    element: <PublicLayout />,
    errorElement: (
      <div className="h-lvh flex justify-center items-center">
        <NotFound />
      </div>
    ),
    children: [
      {
        path: "/",
        element: <LandingPage />,
      },
      {
        path: "contact",
        element: (
          <h1 className="container m-auto py-10 h-[70vh]">
            HELLO FROM Contact Us
          </h1>
        ),
      },
      {
        path: "/privacy-policy",
        element: (<PrivacyPolicy />),
      },
            {
        path: "terms-of-service",
        element: (<TermsOfService />),
      }
    ],
  },
  {
    element: <GuestRoute />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    element: <ForgotPasswordPage />,
    path: "/forgot-password",
  },
  {
    element: <ResetPasswordPage />,
    path: "/reset-password",
  },
  {
    element: <TwoFactorPage />,
    path: "/verify-2fa",
  },
  // --- Protected Routes ---
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "dashboard",
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <DashboardRedirect />,
          },
          {
            element: <RoleRoute allowedRoles={UserRole.RECEPTION_EMPLOYEE} />,
            children: [
              {
                path: "reception",
                children: [
                  {
                    index: true,
                    element: <ReceptionOverview />,
                  },
                  {
                    path: "registration",
                    element: <h1>hello from reception registration</h1>,
                  },
                  {
                    path: "online-bookings",
                    element: <h1>hello from reception bookings</h1>,
                  },
                  {
                    path: "queue-monitoring",
                    element: <h1>hello from reception monitoring</h1>,
                  },
                  {
                    path: "clinic-status",
                    element: <h1>hello from reception status</h1>,
                  },
                  {
                    path: "chat",
                    element: <h1>hello from reception chat</h1>,
                  },
                  {
                    path: "profile",
                    element: <h1>hello from reception profile</h1>,
                  },
                ],
              },
            ],
          },
          {
            element: <RoleRoute allowedRoles={UserRole.CLINIC_ADMIN} />,
            children: [
              {
                path: "clinic-admin",
                children: [
                  {
                    index: true,
                    element: <OverviewClinicAdmin />,
                  },
                  {
                    path: "clinic",
                    element: <ClinicPage />,
                  },
                  {
                    path: "staff",
                    element: <StaffPage />,
                  },
                  {
                    path: "working-hours",
                    element: <WorkingHours />,
                  },
                  {
                    path: "chat",
                    element: <h1>hello from reception chat</h1>,
                  },
                  {
                    path: "profile",
                    element: <Settings />,
                  },
                ],
              },
            ],
          },
          {
            element: <RoleRoute allowedRoles={UserRole.SUPER_ADMIN} />,
            children: [
              {
                path: "super-user",
                children: [
                  {
                    index: true,
                    element: <Overview />,
                  },
                  {
                    path: "admins",
                    element: <Admins />,
                  },
                  {
                    path: "clinics",
                    element: <Clinics />,
                  },
                  {
                    path: "chat",
                    element: <h1>hello from reception chat</h1>,
                  },
                  {
                    path: "profile",
                    element: <Profile />,
                  },
                ],
              },
            ],
          },
          {
            element: <RoleRoute allowedRoles={UserRole.DOCTOR} />,
            children: [
              {
                path: "doctor",
                children: [
                  {
                    index: true,
                    element: <h1>hello from doctor home</h1>,
                  },
                  {
                    path: "appointments",
                    element: <h1>hello from doctor appointments</h1>,
                  },
                  {
                    path: "patients",
                    element: <h1>hello from doctor patients</h1>,
                  },
                  {
                    path: "chat",
                    element: <h1>hello from reception chat</h1>,
                  },
                  {
                    path: "profile",
                    element: <h1>hello from doctor profile</h1>,
                  },
                ],
              },
            ],
          },
          {
            element: <RoleRoute allowedRoles={UserRole.PATIENT} />,
            children: [
              {
                path: "patient",
                children: [
                  {
                    index: true,
                    path: "search",
                    element: <SearchPage />,
                  },
                  {
                    path: "appointments",
                    element: <MyAppointments />,
                  },
                  {
                    path: "doctors/:id",
                    element: <DoctorProfilePage />,
                  },
                  {
                    path: "chat",
                    element: <h1>hello from reception chat</h1>,
                  },
                  {
                    path: "profile",
                    element: <PatientSettings />,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]);

export default routes;
