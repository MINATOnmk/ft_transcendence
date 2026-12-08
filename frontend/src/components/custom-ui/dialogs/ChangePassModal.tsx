import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  changePasswordFormSchema,
  type changePasswordFormSchemaType,
} from "@/types/zodSchemas";
import { Spinner } from "@/components/ui/spinner";
import { LuKeyRound, LuSave } from "react-icons/lu";
import { dialogStyle } from "./dialogStyles";
import axios from "axios";
import { toast } from "react-toastify";
import api from "@/APIs/api";

interface ModalResetPasswordProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message;
  }
  return "Something went wrong";
};

const onSubmit = async (
  data: changePasswordFormSchemaType,
  handleOpenChange: (open: boolean) => void,
) => {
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
      <DialogContent className={`${dialogStyle.content} sm:max-w-md`}>
        <form
          onSubmit={handleSubmit(async (values) => {
            await onSubmit(values, handleOpenChange);
          })}
          className="flex min-h-0 flex-1 flex-col"
        >
          <DialogHeader className={dialogStyle.header}>
            <div className={dialogStyle.icon}>
              <LuKeyRound className="size-6" />
            </div>
            <div className="min-w-0 flex-1">
              <DialogTitle className={dialogStyle.title}>
                Change <span className="text-(--primary-color)">Password</span>
              </DialogTitle>
              <DialogDescription className={dialogStyle.description}>
                Enter your current password and choose a new one.
              </DialogDescription>
            </div>
          </DialogHeader>

          <div className={`${dialogStyle.body} flex flex-col gap-3`}>
            <Input
              type="password"
              placeholder="Current password"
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
              {...register("newPassword")}
            />
            {errors.newPassword && (
              <p className="text-sm text-red-500">
                {errors.newPassword.message}
              </p>
            )}
          </div>

          <DialogFooter className={dialogStyle.footer}>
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
