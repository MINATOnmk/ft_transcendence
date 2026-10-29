import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { Logo } from "./Logo.js";
import { ButtonBlue, ButtonWhite } from "./Buttons.js";

export const Navbare = () => {
  const navigate = useNavigate();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm ${isActive ? "font-bold text-brand" : "font-medium text-[#808080] hover:text-blue-600"}`;

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e8eef9] bg-white px-6 py-3.5 md:px-12">
        <div>
          <Logo />
        </div>
        <nav aria-label="Main" className="flex flex-wrap gap-7">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/search" className={linkClass}>
            Find a Doctor
          </NavLink>
          <NavLink to="/features" className={linkClass}>
            Features
          </NavLink>
          <NavLink to="/appointments" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/appointments" className={linkClass}>
            Contact
          </NavLink>
        </nav>
        <div className="flex justify-between items-center gap-2">
          <ButtonWhite text={"Log In"} action={() => navigate("/login-up")} />
          <ButtonBlue text={"Sign Up"} action={() => navigate("/sign-up")} />
        </div>
      </header>
    </>
  );
};
