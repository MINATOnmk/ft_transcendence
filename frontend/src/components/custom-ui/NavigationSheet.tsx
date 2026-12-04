import { LuMenu } from "react-icons/lu";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Button } from "../ui/button";
import { Logo } from "./Logo";
import { NavMenu } from "./NavMenu";

export const NavigationSheet = () => {
  return (
    <Sheet>
      <SheetTrigger render={<Button size="icon" variant="outline" />}>
        <LuMenu />
      </SheetTrigger>
      <SheetContent className="px-6 py-3">
        <Logo />
        <NavMenu className="mt-6 h-full flex justify-start items-start" orientation="vertical" />
      </SheetContent>
    </Sheet>
  );
};
