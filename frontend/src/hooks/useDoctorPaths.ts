import { useLocation } from "react-router-dom";

/**
 * Doctor links depend on where the page is shown:
 *  - inside the patient dashboard → stay in the dashboard
 *  - on the public site          → public pages
 */
export function useDoctorPaths() {
  const { pathname } = useLocation();
  const inPatientDashboard = pathname.startsWith("/dashboard/patient");

  const doctorsBase = inPatientDashboard ? "/dashboard/patient/doctors" : "/doctors";

  return {
    profile: (id: string) => `${doctorsBase}/${id}`,
    booking: (id: string) => `${doctorsBase}/${id}?book=1`,
    search: inPatientDashboard ? "/dashboard/patient/search" : "/find-doctor",
  };
}
