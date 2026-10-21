import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "../components/layouts/PublicLayout.js";
import DashboardLayout from "../components/layouts/DashboardLayout.js";
import LoginPage from "../pages/LoginPage.js";
import RegisterPage from "../pages/RegisterPage.js";
import ForgotPasswordPage from "../pages/ForgotPasswordPage.js";
import ResetPasswordPage from "../pages/ResetPasswordPage.js";
import SearchPage from "@/pages/searchDocor/SearchPage.js";
import ProtectedRoute from "./ProtectedRoute.js";
import TwoFactorPage from "@/pages/TwoFactorPage.js";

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
        element: (
          <h1 className="container m-auto py-10 h-[70vh]">HELLO FROM HOME</h1>
        ),
      },
      {
        path: "/find-doctor",
        element: (
          <h1 className="container m-auto py-10 h-[70vh]">HELLO FROM Find a Doctor</h1>
        ),
      },
      {
        path: "/search",
        element: <SearchPage />,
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
          <h1 className="container m-auto py-10 h-[70vh]">HELLO FROM Features</h1>
        ),
      },
      {
        path: "/how-it-works",
        element: (
          <h1 className="container m-auto py-10 h-[70vh]">HELLO FROM How it works</h1>
        ),
      },
      {
        path: "/princing",
        element: (
          <h1 className="container m-auto py-10 h-[70vh]">HELLO FROM Pricing</h1>
        ),
      },      {
        path: "/contact-us",
        element: (
          <h1 className="container m-auto py-10 h-[70vh]">HELLO FROM Contact Us</h1>
        ),
      },
    ],
  },
  {
    element : <LoginPage />,
    path:"/login"
  },
  {
    element : <RegisterPage />,
    path:"/register"
  },
  {
    element : <ForgotPasswordPage />,
    path:"/forgot-password"
  },
  {
    element : <ResetPasswordPage />,
    path:"/reset-password"
  },
  {
    element : <TwoFactorPage />,
    path:"/verify-2fa"
  },
  // --- Protected Routes ---
  {
    element: <ProtectedRoute />, // Wraps all child routes
    children: [
      {
        element: <DashboardLayout />,
        path: '/dashboard',
        errorElement: (
          <div className="h-lvh flex justify-center items-center">
            <p> Oops! Page not found.</p>
          </div>
        ),
        children: [
          {
            index: true,
            element: (
              <h1 className="h-[70vh]">HELLO FROM Overview</h1>
            ),
          },
          {
            path: "registration",
            element: (
              <h1 className="h-[70vh]">HELLO FROM Find a registration</h1>
            ),
          },
          {
            path: "online-bookings",
            element: (
              <h1 className="h-[70vh]">HELLO FROM online bookings</h1>
            ),
          },
          {
            path: "queue-monitoring",
            element: (
              <h1 className="h-[70vh]">HELLO FROM queue-monitoring</h1>
            ),
          },
          {
            path: "clinic-status",
            element: (
              <h1 className="h-[70vh]">HELLO FROM clinic-status</h1>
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
