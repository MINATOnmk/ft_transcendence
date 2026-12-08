import { LuLogOut, LuTriangleAlert } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { dialogStyle } from "./dialogStyles";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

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
      <DialogContent className={`${dialogStyle.content} sm:max-w-md`}>
        <DialogHeader className={dialogStyle.header}>
          <div className={dialogStyle.dangerIcon}>
            <LuTriangleAlert className="size-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <DialogTitle className={dialogStyle.title}>Log out</DialogTitle>
            <DialogDescription className={dialogStyle.description}>
              You will need to log in again.
            </DialogDescription>
          </div>
        </DialogHeader>
        <div className={dialogStyle.body}>
          Are you sure you want to log out? You will need to log in again to
          access your account.
        </div>
        <DialogFooter className={dialogStyle.footer}>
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
