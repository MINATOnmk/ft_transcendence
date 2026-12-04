import { Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "../ui/navigation-menu";
import type { ComponentProps } from "react";

const LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Features", href: "/#features" },
  { name: "Contact", href: "/contact" },
];

export const NavMenu = (props: ComponentProps<typeof NavigationMenu>) => {
  const vertical = props.orientation === "vertical";

  return (
    <NavigationMenu {...props}>
      <NavigationMenuList className={vertical ? "-ms-2 flex-col items-start justify-start gap-1" : ""}>
        {LINKS.map((link) => (
          <NavigationMenuItem key={link.href} className={vertical ? "w-full" : ""}>
            <NavigationMenuLink
              className={navigationMenuTriggerStyle({ className: vertical ? "w-full justify-start" : "" })}
              render={<Link to={link.href}>{link.name}</Link>}
            />
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
};
