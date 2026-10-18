import { Link, useNavigate } from "react-router-dom";
import { Logo } from "./Logo.js";
import { ButtonBlue, ButtonWhite } from "./Button.js";

export const Navbare = () => {
  const navigate = useNavigate();

  const links = [
    { name: "Home", href: "" },
    { name: "Find a Doctor", href: "find-doctor" },
    { name: "About", href: "about" },
    { name: "Features", href: "features" },
    { name: "How it works", href: "how-it-works" },
    { name: "Pricing", href: "princing" },
    { name: "Contact Us", href: "contact-us" },
  ];

  return (
    <>
      <header className="sticky h-16 shadow-md top-0 z-50">
        <div className="container m-auto flex justify-between items-center">
          <div>
            <Logo />
          </div>
          <nav>
            <ul className="flex justify-between items-center gap-5">
              {links.map((ele, index) => {
                return (
                  <li key={index}>
                    <Link to={ele.href} className="opacity-60">{ele.name}</Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex justify-between items-center gap-2">
            <ButtonBlue text={"Sign Up"} action={() => navigate("/sign-up")} />
            <ButtonWhite text={"Log In"} action={() => navigate("/login-up")} />
          </div>
        </div>
      </header>
    </>
  );
};
