import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "../components/layouts/PublicLayout.js";
import DashboardLayout from "../components/layouts/DashboardLayout.js";
import LandingPage from "../pages/LandingPage.js";
import OverviewClinicAdmin from "../pages/clinicAdmin/Overview.js";
import ClinicPage from "../pages/clinicAdmin/Clinic.js";
import StaffPage from "../pages/clinicAdmin/Staff.js";
import WorkingHours from "../pages/clinicAdmin/WorkingHours.js";
import LoginPage from "../pages/LoginPage.js";
import RegisterPage from "../pages/RegisterPage.js";
import ForgotPasswordPage from "../pages/ForgotPasswordPage.js";
import ResetPasswordPage from "../pages/ResetPasswordPage.js";
import SearchPage from "@/pages/searchDocor/SearchPage.js";
import ProtectedRoute from "./ProtectedRoute.js";
import TwoFactorPage from "@/pages/TwoFactorPage.js";
import DoctorProfilePage from "../pages/DoctorProfile/DoctorProfilePages.tsx";
import ProtectedClinicAdminRoute from "./ProtectedClinicAdminRoute.tsx";
import Settings from "@/pages/clinicAdmin/SettingPage.tsx";

const routes = createBrowserRouter([
  {
    element: <PublicLayout />,
    errorElement: (
      <div className="h-lvh flex justify-center items-center">
        <p> Oops! Page not found.</p>
      </div>
    ),
    children: [
      {
        path: "/",
        element: <LandingPage />,
      },
      {
        path: "/find-doctor",
        element: (
          <h1 className="container m-auto py-10 h-[70vh]">
            HELLO FROM Find a Doctor
          </h1>
        ),
      },
      {
        path: "/search",
        element: <SearchPage />,
      },
      {
        path: "/doctors/:id",
        element: <DoctorProfilePage />,
      },
      {
        path: "/about",
        element: (
          <h1 className="container m-auto py-10 h-[70vh]">HELLO FROM About</h1>
        ),
      },
      {
        path: "/features",
        element: (
          <h1 className="container m-auto py-10 h-[70vh]">
            HELLO FROM Features
          </h1>
        ),
      },
      {
        path: "/how-it-works",
        element: (
          <h1 className="container m-auto py-10 h-[70vh]">
            HELLO FROM How it works
          </h1>
        ),
      },
      {
        path: "/princing",
        element: (
          <h1 className="container m-auto py-10 h-[70vh]">
            HELLO FROM Pricing
          </h1>
        ),
      },
      {
        path: "/contact-us",
        element: (
          <h1 className="container m-auto py-10 h-[70vh]">
            HELLO FROM Contact Us
          </h1>
        ),
      },
    ],
  },
  {
    element: <LoginPage />,
    path: "/login",
  },
  {
    element: <RegisterPage />,
    path: "/register",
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
    element: <ProtectedRoute />, // Wraps all child routes
    children: [
      {
        element: <DashboardLayout />,
        path: "/dashboard",
        errorElement: (
          <div className="h-lvh flex justify-center items-center">
            <p> Oops! Page not found.</p>
          </div>
        ),
        children: [
          {
            index: true,
            element: <h1 className="h-[70vh]">HELLO FROM Overview</h1>,
          },
          {
            path: "registration",
            element: (
              <h1 className="h-[70vh]">HELLO FROM Find a registration</h1>
            ),
          },
          {
            path: "online-bookings",
            element: <h1 className="h-[70vh]">HELLO FROM online bookings</h1>,
          },
          {
            path: "queue-monitoring",
            element: <h1 className="h-[70vh]">HELLO FROM queue-monitoring</h1>,
          },
          {
            path: "clinic-status",
            element: <h1 className="h-[70vh]">HELLO FROM clinic-status</h1>,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedClinicAdminRoute />, // Wraps all child routes
    children: [
      {
        element: <DashboardLayout />,
        path: "/dashboard/clinic-admin",
        errorElement: (
          <div className="h-lvh flex justify-center items-center">
            <p> Oops! Page not found.</p>
          </div>
        ),
        children: [
          {
            index: true,
            element: (
              <OverviewClinicAdmin />
            ),
          },
          {
            path: "clinic",
            element: (
              <ClinicPage />
            ),
          },
          {
            path: "staff",
            element: (
              <StaffPage />
            ),
          },
          {
            path: "working-hours",
            element: (
              <WorkingHours />
            ),
          },
          {
            path: "setting",
            element: (
              <Settings />
            ),
          },
        ],
      },
    ],
  },
  //   {
  //   element: <DashboardLayout />,
  //   path: '/dashboard',
  //   errorElement: (
  //     <div className="h-lvh flex justify-center items-center">
  //       <p> Oops! Page not found.</p>
  //     </div>
  //   ),
  //   children: [
  //     {
  //       index: true,
  //       element: (
  //         <h1 className="h-[70vh]">HELLO FROM Overview</h1>
  //       ),
  //     },
  //     {
  //       path: "registration",
  //       element: (
  //         <h1 className="h-[70vh]">HELLO FROM Find a registration</h1>
  //       ),
  //     },
  //     {
  //       path: "online-bookings",
  //       element: (
  //         <h1 className="h-[70vh]">HELLO FROM online bookings</h1>
  //       ),
  //     },
  //     {
  //       path: "queue-monitoring",
  //       element: (
  //         <h1 className="h-[70vh]">HELLO FROM queue-monitoring</h1>
  //       ),
  //     },
  //     {
  //       path: "clinic-status",
  //       element: (
  //         <h1 className="h-[70vh]">HELLO FROM clinic-status</h1>
  //       ),
  //     },
  //   ],
  // },
]);

export default routes;
