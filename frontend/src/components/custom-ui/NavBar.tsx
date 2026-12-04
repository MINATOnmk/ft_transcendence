import { Logo } from "./Logo.js";
import { Button } from "../ui/button.js";
import { NavMenu } from "./NavMenu.js";
import { NavigationSheet } from "./NavigationSheet.js";
import { useNavigate } from "react-router-dom";

export const Navbare = () => {
  const navigate = useNavigate();

  return (
    <nav className="h-16 border-b bg-background shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <NavMenu className="hidden md:block" />

        <div className="flex items-center gap-3">
          <Button
            onClick={() => navigate("/login")}
            className="bg-[#1a6cfe] text-white hover:bg-[#1a6cfe]/90 py-1.5 px-4 cursor-pointer shadow-2xl rounded-lg"
          >
            Log In
          </Button>
          <Button
            onClick={() => navigate("/register")}
            className="hidden sm:inline-flex bg-white text-blue-500 hover:bg-blue-100 py-1.5 px-4 cursor-pointer shadow-2xl rounded-lg border border-stone-200 font-bold"
          >
            Sign Up
          </Button>

          <div className="md:hidden">
            <NavigationSheet />
          </div>
        </div>
      </div>
    </nav>
  );
};
