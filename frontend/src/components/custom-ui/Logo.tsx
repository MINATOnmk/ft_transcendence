import { Link } from "react-router-dom";

export function ClinicFlowMark() {
  return <img src="/clinicflow-icon.png" alt="" width={36} height={36} className="size-9 shrink-0 object-contain" />;
}

export const Logo = () => {
  return (
    <>
      <Link
        aria-label="ClinicFlow"
        to="/"
        className="flex items-center gap-2 text-2xl font-extrabold text-gray-900"
      >
        <ClinicFlowMark />
        <span className="group-data-[collapsible=icon]:hidden">
          Clinic<span className="text-blue-600">Flow</span>
        </span>
      </Link>
    </>
  );
};


export const LogoDashboard = () => {
  return (
    <>
      <Link
        aria-label="ClinicFlow"
        to="/dashboard/"
        className="flex items-center gap-2 text-2xl font-extrabold text-gray-900 h-12.5"
      >
        <ClinicFlowMark />
        <span className="group-data-[collapsible=icon]:hidden">
          Clinic<span className="text-blue-600">Flow</span>
        </span>
      </Link>
    </>
  );
};