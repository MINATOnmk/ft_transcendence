import { Link } from "react-router-dom";
import { Logo } from "./Logo.js";
import { Separator } from "../ui/separator.js";

export const Footer = () => {

  const links = [
    {
      title: "Home",
      href: "#",
    },
    {
        title: "Contact",
        href: "/#contact",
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
        <div className="flex items-center justify-center px-6 py-6 sm:flex-row xl:px-0">
          <span className="text-muted-foreground">
            &copy; {new Date().getFullYear()}{" "}ClinicFlow
          </span>
        </div>
      </div>
    </footer>
  );
};
