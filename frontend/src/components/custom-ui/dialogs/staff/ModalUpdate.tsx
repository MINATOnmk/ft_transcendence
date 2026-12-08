import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { LuSquarePen } from "react-icons/lu";
import api from "@/APIs/api";
import { UserRole } from "@/types/UsersTypes";
import {
  staffUpdtaeFormSchema,
  type staffUpdtaeFormSchemaType,
} from "@/types/zodSchemas";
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
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { dialogStyle } from "../dialogStyles";
import { getErrorMessage, getName, getPath, useEmployee } from "./staffUtils";
import { EmployeeHeader } from "./EmployeeHeader";

export const ModalUpdate = ({ id, role }: { id: string; role: UserRole }) => {
  const [open, setOpen] = useState(false);
  const employee = useEmployee(id, role, open);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<staffUpdtaeFormSchemaType>({
    resolver: zodResolver(staffUpdtaeFormSchema),
    defaultValues: { first_name: "", last_name: "", email: "" },
  });

  useEffect(() => {
    if (!employee) return;
    reset({
      first_name: employee.first_name || "",
      last_name: employee.last_name || "",
      email: employee.user?.email || "",
    });
  }, [employee, reset]);

  const onUpdate = async (data: staffUpdtaeFormSchemaType) => {
    try {
      await api.patch(`/${getPath(role)}/register/${employee?.user?.id}`, data);
      toast.success(`Successfully updated ${getName(role)}`);
      setOpen(false);
    } catch (error) {
      toast.error(`Error updating ${getName(role)}: ${getErrorMessage(error)}`);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="secondary"
            className="cursor-pointer bg-amber-50 text-amber-500 hover:bg-amber-100 hover:text-amber-800"
          >
            <LuSquarePen />
          </Button>
        }
      />
      <DialogContent className={`${dialogStyle.content} sm:max-w-2xl`}>
        <DialogHeader className={dialogStyle.header}>
          <div className={dialogStyle.icon}>
            <LuSquarePen className="size-6" />
          </div>
          <div className="min-w-0 flex-1">
            <DialogTitle className={dialogStyle.title}>
              Update profile{" "}
              <span className="text-(--primary-color)">info</span>
            </DialogTitle>
            <DialogDescription className={dialogStyle.description}>
              Update employee profile information here.
            </DialogDescription>
          </div>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onUpdate)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className={dialogStyle.body}>
            <EmployeeHeader employee={employee} />

            <FieldGroup>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <Field>
                  <FieldLabel htmlFor="first-name">First Name</FieldLabel>
                  <Input id="first-name" {...register("first_name")} />
                  {errors.first_name && (
                    <FieldError errors={[errors.first_name]} />
                  )}
                </Field>

                <Field>
                  <FieldLabel htmlFor="last-name">Last Name</FieldLabel>
                  <Input id="last-name" {...register("last_name")} />
                  {errors.last_name && (
                    <FieldError errors={[errors.last_name]} />
                  )}
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" {...register("email")} />
                {errors.email && <FieldError errors={[errors.email]} />}
              </Field>
            </FieldGroup>
          </div>

          <DialogFooter className={dialogStyle.footer}>
            <DialogClose
              render={
                <Button type="button" className="btnGhost">
                  Cancel
                </Button>
              }
            />
            <Button
              type="submit"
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
                  <LuSquarePen />
                  Update
                </span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
