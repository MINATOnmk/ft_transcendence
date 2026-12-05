import { LuLogOut, LuTriangleAlert } from "react-icons/lu";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar";

interface ModalLogOutProps {
  logout: () => void;
}

export const ModalLogOut = ({ logout }: ModalLogOutProps) => {
  return (
    <Dialog>
      <SidebarMenu>
        <SidebarMenuItem>
          <DialogTrigger
            render={
              <SidebarMenuButton
                tooltip="Log out"
                className="h-11 cursor-pointer rounded-xl text-sm font-medium text-red-700 hover:bg-red-50 hover:text-red-800"
              />
            }
          >
            <LuLogOut aria-hidden="true" />
            <span>Log out</span>
          </DialogTrigger>
        </SidebarMenuItem>
      </SidebarMenu>
      <DialogContent className="globale-card-style p-4! sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <LuTriangleAlert className="text-red-500" aria-hidden="true" />
            Log out
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to log out? You will need to log in again to
            access your account.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2">
          <DialogClose
            render={
              <Button variant="ghost" className="btnGhost">
                Cancel
              </Button>
            }
          />
          <Button onClick={logout} className="btnDestructive">
            <LuLogOut aria-hidden="true" /> Log out
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
