import type { IconType } from "react-icons";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { LuArrowRightToLine, LuTriangleAlert } from "react-icons/lu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import api from "@/APIs/api";
import { toast } from "react-toastify";
import { useAuth } from "@/context/useAuth";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export interface SettingType {
  title: string;
  description: string;
  Icon: IconType;
  color: string;
  action: () => void;
}

interface ModalDeleteAccountProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const SettingCard = ({
  title,
  description,
  action,
  color,
  Icon,
}: SettingType) => {
  return (
    <Card
      role="button"
      tabIndex={0}
      className={`cursor-pointer ${color}`}
      onClick={action}
      onKeyDown={(e) => {
        if (e.key === " ") action();
      }}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm font-bold capitalize text-slate-900">
          <Icon aria-hidden="true" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardAction>
          <LuArrowRightToLine aria-hidden="true" />
        </CardAction>
      </CardHeader>
    </Card>
  );
};

export const ModalDeleteAccount = ({
  open,
  onOpenChange,
}: ModalDeleteAccountProps) => {
  const { profile, logout } = useAuth();
  const [deleting, setDeleting] = useState(false);

  const handleOpenChange = (value: boolean) => {
    if (deleting) return;
    onOpenChange(value);
  };

  const handleDelete = async () => {
    if (!profile?.id) {
      toast.error("User profile not found. Please log in again.");
      return;
    }

    setDeleting(true);
    try {
      await api.delete(`/clinic-admin/${profile.id}`);
      toast.success("Your account has been deleted.");
      await logout();
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : null;
      toast.error(message || "Could not delete your account.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="globale-card-style p-4! sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <LuTriangleAlert className="text-red-500" aria-hidden="true" />
            Delete <span className="text-[#2563eb]">Account</span>
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete your account? This action is permanent and cannot be undone. All your data will be lost.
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
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting && <Spinner />}
            {deleting ? "Deleting..." : "Delete account"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const ModalResetPassword = ({
  open,
  onOpenChange,
}: ModalDeleteAccountProps) => {
  const navigate = useNavigate();

  const handleOpenChange = (value: boolean) => {
    onOpenChange(value);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="globale-card-style p-4! sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Reset <span className="text-[#2563eb]">Password</span>
          </DialogTitle>
          <DialogDescription>
            You will be redirected to the reset password page. Please follow the instructions to reset your password and recover your account.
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
          <Button
            variant="ghost"
            className="btnPrimary"
            onClick={() => navigate("/reset-password")}
          >
            reset password
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
