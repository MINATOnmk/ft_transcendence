import { Link } from "react-router-dom";
import { Logo } from "./Logo.js";
import { LuFacebook, LuGithub, LuInstagram, LuLinkedin } from "react-icons/lu";
import { Separator } from "../ui/separator.js";

export const Footer = () => {

  const links = [
    {
      title: "Home",
      href: "#",
    },
    {
        title: "Contact",
        href: "#contact",
    },
    {
        title: "Privacy Policy",
        href: "/privacy-policy",
    },
    {
        title: "Terms of Service",
        href: "/terms-of-service",
    },
  ];

  return (
    <footer className="border-t">
      <div className="mx-auto max-w-(--breakpoint-xl)">
        <div className="flex flex-col items-center justify-start py-12">
          <Logo />

          <ul className="mt-6 flex flex-wrap items-center gap-4">
            {links.map(({ title, href }) => (
              <li key={title}>
                <Link
                  className="text-muted-foreground hover:text-foreground"
                  to={href}
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Separator />
        <div className="flex flex-col-reverse items-center justify-between gap-x-2 gap-y-5 px-6 py-8 sm:flex-row xl:px-0">
          <span className="text-muted-foreground">
            &copy; {new Date().getFullYear()}{" "}ClinicFlow
            . All rights reserved.
          </span>

          <div className="flex items-center gap-5 text-muted-foreground">
            <Link to="#" target="_blank">
              <LuFacebook className="h-5 w-5" />
            </Link>
            <Link to="#" target="_blank">
              <LuLinkedin className="h-5 w-5" />
            </Link>
            <Link to="#" target="_blank">
              <LuInstagram className="h-5 w-5" />
            </Link>
            <Link to="#" target="_blank">
              <LuGithub className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
