import { Link } from "react-router-dom";

export const Logo = () => {
  return (
    <>
      <Link
        to="/"
        className="flex items-center gap-2 text-2xl font-extrabold text-gray-900"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
          <span className="text-2xl text-white font-bold">+</span>
        </span>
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
        to="/dashboard/"
        className="flex items-center gap-2 text-2xl font-extrabold text-gray-900 h-12.5"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
          <span className="text-2xl text-white font-bold">+</span>
        </span>
        <span className="group-data-[collapsible=icon]:hidden">
          Clinic<span className="text-blue-600">Flow</span>
        </span>
      </Link>
    </>
  );
};