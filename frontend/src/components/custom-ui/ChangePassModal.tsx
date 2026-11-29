import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../ui/button";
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
import {
  changePasswordFormSchema,
  type changePasswordFormSchemaType,
} from "@/types/zodSchemas";
import { Spinner } from "../ui/spinner";
import { LuSave } from "react-icons/lu";
import axios from "axios";
import { toast } from "react-toastify";
import api from "@/APIs/api";

interface ModalResetPasswordProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: changePasswordFormSchemaType) => Promise<void>;
}

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message;
  }
  return "Something went wrong";
};

const onSubmit = async (data: changePasswordFormSchemaType, handleOpenChange: (open: boolean) => void) => {
  try {
    await api.post("auth/change-password", {
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    });
    toast.success("Password changed successfully");
    handleOpenChange(false);
  } catch (error) {
    const errorMessage = getErrorMessage(error);
    toast.error(errorMessage);
  }
};

export const ModalResetPassword = ({
  open,
  onOpenChange,
}: ModalResetPasswordProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<changePasswordFormSchemaType>({
    resolver: zodResolver(changePasswordFormSchema),
  });

  const handleOpenChange = (value: boolean) => {
    if (!value) reset();
    onOpenChange(value);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="globale-card-style p-4! sm:max-w-md">
        <form
          onSubmit={handleSubmit(async (values) => {
            await onSubmit(values, handleOpenChange);
          })}
          className="flex flex-col gap-4"
        >
          <DialogHeader>
            <DialogTitle>
              change <span className="text-[#2563eb]">Password</span>
            </DialogTitle>
            <DialogDescription>
              Enter your current password and choose a new one.
            </DialogDescription>
          </DialogHeader>

          <Input
            type="password"
            placeholder="Current password"
            // autoComplete="current-password"
            {...register("currentPassword")}
          />
          {errors.currentPassword && (
            <p className="text-sm text-red-500">
              {errors.currentPassword.message}
            </p>
          )}

          <Input
            type="password"
            placeholder="New password"
            // autoComplete="new-password"
            {...register("newPassword")}
          />
          {errors.newPassword && (
            <p className="text-sm text-red-500">{errors.newPassword.message}</p>
          )}

          <DialogFooter className="gap-2">
            <DialogClose
              render={
                <Button type="button" variant="ghost" className="btnGhost">
                  Cancel
                </Button>
              }
            />
            <Button
              type="submit"
              variant="ghost"
              className="btnPrimary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <Spinner />
                  Updating...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <LuSave />
                  change password
                </span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
