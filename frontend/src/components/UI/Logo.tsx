import { useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.png";

export const Logo = () => {
  const navigate = useNavigate();

  return (
    <>
      <div
        className="cursor-pointer flex justify-between items-center"
        onClick={() => navigate("/")}
      >
        <img className="w-16" src={logo} alt="logo" />
        <p className="text-2xl font-extrabold">
          Clinic<span className="text-[#1a6cfe]">Flow</span>
        </p>
      </div>
    </>
  );
};
