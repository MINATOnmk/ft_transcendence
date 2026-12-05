import { useForm } from "react-hook-form";
import api from "@/APIs/api";
import {
  UserRole,
  type DoctorType,
  type ReceptionType,
} from "@/types/UsersTypes";
import axios from "axios";
import { useEffect, useState, type ReactNode } from "react";
import { toast } from "react-toastify";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { LuInfo, LuSquarePen, LuTrash, LuTriangleAlert } from "react-icons/lu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import {
  staffUpdtaeFormSchema,
  type staffUpdtaeFormSchemaType,
} from "@/types/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Spinner } from "../ui/spinner";

type Employee = DoctorType | ReceptionType;

const getPath = (role: UserRole) =>
  role === UserRole.DOCTOR ? "doctor" : "reception";

const getName = (role: UserRole) =>
  role === UserRole.DOCTOR ? "doctor" : "reception staff";

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message;
  }
  return "Something went wrong";
};

function useEmployee(id: string, role: UserRole, open: boolean) {
  const [employee, setEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    if (!open) return;

    api
      .get(`/${getPath(role)}/${id}`)
      .then((res) => setEmployee(res.data.data))
      .catch((error) => toast.error(getErrorMessage(error)));
  }, [id, role, open]);

  return employee;
}

function EmployeeHeader({ employee }: { employee: Employee | null }) {
  const isDoctor = employee?.user?.role === UserRole.DOCTOR;

  return (
    <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
      <Avatar size="default" className="h-12 w-12">
        <AvatarImage src={employee?.photo_url} alt="profile" />
        <AvatarFallback>
          {employee?.first_name?.[0]?.toUpperCase()}
          {employee?.last_name?.[0]?.toUpperCase()}
        </AvatarFallback>
      </Avatar>

      <div className="flex flex-col items-start">
        <p className="flex items-center gap-1 text-sm font-bold capitalize text-slate-900">
          <span>
            {isDoctor && "Dr. "}
            {employee?.last_name} {employee?.first_name}
          </span>
          <Badge
            variant="secondary"
            className={`capitalize ${isDoctor ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}
          >
            {employee?.user?.role}
          </Badge>
        </p>
        <p className="text-xs text-slate-600">{employee?.user?.email}</p>
      </div>
    </div>
  );
}

function InfoItem({
  label,
  children,
  wide,
}: {
  label: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={`flex flex-col ${wide ? "col-span-2" : ""}`}>
      <span className="text-xs text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-900">{children}</span>
    </div>
  );
}

// * ---------- Delete ----------
export const ModalDelete = ({ id, role }: { id: string; role: UserRole }) => {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/${getPath(role)}/${id}`);
      toast.success(`${getName(role)} deleted successfully!`);
      setOpen(false);
    } catch (error) {
      toast.error(`Error deleting ${getName(role)}: ${getErrorMessage(error)}`);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="secondary"
            className="cursor-pointer bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-800"
          >
            <LuTrash />
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm globale-card-style">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <LuTriangleAlert className="text-red-500" />
            Delete <span className="text-[#2563eb]">Employee</span>
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this employee? They will lose access
            to the clinic's system and all associated data. This action cannot
            be undone.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-end gap-2">
          <DialogClose render={<Button className="btnGhost">Cancel</Button>} />
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// * ---------- Info ---------- */
export const ModalInfo = ({ id, role }: { id: string; role: UserRole }) => {
  const [open, setOpen] = useState(false);
  const employee = useEmployee(id, role, open);

  const doctor = employee && "specialty_id" in employee ? employee : null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="secondary"
            className="cursor-pointer bg-blue-50 text-blue-500 hover:bg-blue-100 hover:text-blue-800"
          >
            <LuInfo />
          </Button>
        }
      />
      <DialogContent className="min-w-75 sm:max-w-4xl globale-card-style">
        <DialogHeader>
          <DialogTitle>
            Profile <span className="text-[#2563eb]">info</span>
          </DialogTitle>
          <DialogDescription>
            View employee profile information here.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <EmployeeHeader employee={employee} />

          <div className="grid grid-cols-2 gap-2">
            <InfoItem label="Phone">{employee?.phone || "N/A"}</InfoItem>
            <InfoItem label="CIN">
              <span className="uppercase">{employee?.cin || "N/A"}</span>
            </InfoItem>
            {/* <InfoItem label="Status">
              <Badge
                variant="secondary"
                className={
                  employee?.is_active
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }
              >
                {employee?.is_active ? "Active" : "Inactive"}
              </Badge>
            </InfoItem> */}
            <InfoItem label="Joined">
              {employee?.created_at
                ? new Date(employee.created_at).toLocaleDateString()
                : "-"}
            </InfoItem>

            {doctor && (
              <>
                <InfoItem label="Specialty">
                  {doctor.specialty?.name || "N/A"}
                </InfoItem>
                {doctor.language ? (
                  <InfoItem label="Language">
                    {doctor.language.split("|").join(", ")}
                  </InfoItem>
                ) : (
                  <InfoItem label="Language">N/A</InfoItem>
                )}
                {/* <InfoItem label="Language">{doctor.language || "N/A"}</InfoItem> */}
                <InfoItem label="Education" wide>
                  {doctor.education || "N/A"}
                </InfoItem>
                <InfoItem label="About" wide>
                  {doctor.about || "N/A"}
                </InfoItem>
                {/* <InfoItem label="Bio" wide>{doctor.bio || "N/A"}</InfoItem> */}
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// * ---------- Update ----------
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
      <DialogContent className="min-w-75 sm:max-w-4xl globale-card-style">
        <DialogHeader>
          <DialogTitle>
            Update profile <span className="text-[#2563eb]">info</span>
          </DialogTitle>
          <DialogDescription>
            Update employee profile information here.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <EmployeeHeader employee={employee} />

          <form onSubmit={handleSubmit(onUpdate)} className="w-full">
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

              <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-5">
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
              </div>
            </FieldGroup>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
