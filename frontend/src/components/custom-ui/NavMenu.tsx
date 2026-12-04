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
  { name: "How it works", href: "/#how-it-works" },
  { name: "Contact", href: "/contact" },
];
export const NavMenu = (props: ComponentProps<typeof NavigationMenu>) => (
  <NavigationMenu {...props}>
    <NavigationMenuList className="data-[orientation=vertical]:-ms-2 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start data-[orientation=vertical]:justify-start">
        <NavigationMenuItem>
            {LINKS.map((link) => (
                <NavigationMenuLink
                key={link.href}
                className={navigationMenuTriggerStyle()}
                render={<Link to={link.href}>{link.name}</Link>}
                />
            ))}
        </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
);
