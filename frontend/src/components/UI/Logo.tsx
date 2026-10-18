import { useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.png";

type LogoProps = {
    size?: "sm" | "md" | "lg" | "xl" | "2xl";
}

export const Logo = ({ size = "2xl" }: LogoProps) => {
  const navigate = useNavigate();

  return (
    <>
      <div
        className="cursor-pointer flex justify-between items-center"
        onClick={() => navigate("/")}
      >
        <img className={`${(size === 'sm') ? 'w-9' : (size === 'md') ? 'w-10' : (size === 'lg') ? 'w-12' :  (size === 'xl') ? 'w-14' : 'w-16' }`} src={logo} alt="logo" />
        <h1 className={`${(size === 'sm') ? 'text-sm' : (size === 'md') ? 'text-base' : (size === 'lg') ? 'lg' :  (size === 'xl') ? 'text-xl' : 'text-2xl' } font-extrabold`}>
          Clinic<span className="text-[#1a6cfe]">Flow</span>
        </h1>
      </div>
    </>
  );
};
