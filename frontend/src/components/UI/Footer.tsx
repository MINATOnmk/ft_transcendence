import { Link } from "react-router-dom";
import { Logo } from "./Logo.js";
// import { ButtonBlue, ButtonWhite } from "./Button.js";
import { LuFacebook, LuInstagram, LuLinkedin, LuTwitter } from "react-icons/lu";

export const Footer = () => {
  //   const navigate = useNavigate();

  const links = [
    {
      header: "Company",
      content: [
        { name: "About", href: "about" },
        { name: "Features", href: "features" },
        { name: "Pricing", href: "pricing" },
        { name: "Contact Us", href: "contact-us" },
      ],
    },
    {
      header: "For Patients",
      content: [
        { name: "Find a Doctor", href: "find-Doctor" },
        { name: "Book Appointment", href: "book-appointment" },
        { name: "FAQ", href: "FAQ" },
      ],
    },
    {
      header: "For Doctors",
      content: [
        { name: "Staff Portal", href: "staff-portal" },
        { name: "Resources", href: "resources" },
        { name: "Help Center", href: "help-center" },
      ],
    },
  ];

  return (
    <>
      <footer className="bg-slate-100 inset-shadow-xl">
        <div className="container m-auto py-10">
          <div className="flex justify-between items-center">
            <div className="flex flex-col justify-between items-start gap-3">
              <Logo />
              <p className="text-stone-600 text-sm">
                A simpler way to manage healthcare. Online <br />
                booking, live queue and paperless records in one
                <br /> platform.
              </p>
              <div className="flex justify-center items-center gap-2">
                <div className="rounded-full bg-blue-200 text-[#1a6cfe] p-2">
                  <LuFacebook />
                </div>
                <div className="rounded-full bg-blue-200 text-[#1a6cfe] p-2">
                  <LuInstagram />
                </div>
                <div className="rounded-full bg-blue-200 text-[#1a6cfe] p-2">
                  <LuTwitter />
                </div>
                <div className="rounded-full bg-blue-200 text-[#1a6cfe] p-2">
                  <LuLinkedin />
                </div>
              </div>
            </div>
            <nav className="flex justify-between items-start gap-10">
              {links.map((ele, index) => {
                return (
                  <div
                    key={index}
                    className="flex flex-col justify-start items-start gap-4"
                  >
                    <p className="font-bold">{ele.header}</p>
                    <ul className="flex flex-col justify-start items-start">
                      {ele.content.map((ele, idx) => {
                        return (
                          <li key={idx}>
                            <Link to={ele.href}>
                              <span className="opacity-60 text-sm">
                                {ele.name}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </nav>
          </div>
          <div>
            <div className="border border-gray-300 my-5" />
            <div className="flex justify-between items-center">
              <p className="opacity-60">
                © 2026 ClinicFlow. All rights reserved.
              </p>
              <div className="flex justify-between items-center gap-5">
                <Link to={"/privacy-policy"} className="opacity-60">
                  Privacy Policy
                </Link>
                <Link to={"/terms-of-service"} className="opacity-60">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
