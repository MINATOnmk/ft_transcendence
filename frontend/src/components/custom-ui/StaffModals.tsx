import { useForm } from "react-hook-form";
import api from "@/APIs/api";
import { UserRole, type DoctorType, type ReceptionType } from "@/types/UsersTypes";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Button } from "../ui/button";
import { LuInfo, LuSquarePen, LuTrash, LuTriangleAlert } from "react-icons/lu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { staffUpdtaeFormSchema, type staffUpdtaeFormSchemaType } from "@/types/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Spinner } from "../ui/spinner";

export const ModalDelete = ({ id, role }: { id: string; role: UserRole }) => {
  const [deleting, setDeleting] = useState(false);
  const handleDelete = async (id: string, role: UserRole) => {
    setDeleting(true);
    try {
      const response =
        role === UserRole.DOCTOR
          ? await api.delete(`/doctor/${id}`).then((res) => res.data)
          : await api.delete(`/reception/${id}`).then((res) => res.data);

      setDeleting(!response.success || false);
      toast.success(
        `${role === UserRole.DOCTOR ? "Doctor" : "Reception staff"} deleted successfully!`,
      );
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(
          `Error deleting ${role === UserRole.DOCTOR ? "doctor" : "reception staff"}: ${error.response?.data.message || error.message}`,
        );
      } else {
        console.log(`Error deleting:`);
        console.error(error);
        toast.error(
          `Error deleting ${role === UserRole.DOCTOR ? "doctor" : "reception staff"}`,
        );
      }
    } finally {
      setDeleting(false);
    }
  };
  return (
    <Dialog>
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
        </DialogHeader>
        <div className="flex items-center justify-start gap-2 pt-4">
          <p className="text-sm text-slate-600">
            Are you sure you want to delete this employee? by deleting this
            employee, you will remove their access to the clinic's system and
            all associated data. This action cannot be undone.
          </p>
        </div>
        <div className="flex items-center justify-end gap-2">
          <DialogClose render={<Button className="btnGhost">Cancel</Button>} />
          <Button
            variant="destructive"
            onClick={() => handleDelete(id, role)}
            disabled={deleting}
          >
            Delete
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export const ModalInfo = ({ id, role }: { id: string; role: UserRole }) => {
  const [employeeInfo, setEmployeeInfo] = useState<
    DoctorType | ReceptionType | null
  >(null);

  useEffect(() => {
    const getEmployeeInfo = async () => {
      const response =
        role === UserRole.DOCTOR
          ? await api.get(`/doctor/${id}`).then((res) => res.data)
          : await api.get(`/reception/${id}`).then((res) => res.data);

      setEmployeeInfo(response.data);
    };

    getEmployeeInfo();
  }, [id, role]);

  const doctor =
    employeeInfo && "specialty_id" in employeeInfo ? employeeInfo : null;

  return (
    <Dialog>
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
            profile <span className="text-[#2563eb]">info</span>
          </DialogTitle>
          <DialogDescription>
            View Employee profile information here.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="flex flex-col items-start justify-start gap-2 sm:flex-row sm:items-center">
            <Avatar size="default" className="h-12 w-12">
              <AvatarImage src={employeeInfo?.photo_url} alt="profile" />
              <AvatarFallback>
                {employeeInfo?.first_name?.[0]?.toUpperCase()}
                {employeeInfo?.last_name?.[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-start justify-start">
              <p className="text-sm font-bold flex items-center gap-1 capitalize text-slate-900">
                <span>
                  {employeeInfo?.user?.role === UserRole.DOCTOR && "Dr."}{" "}
                  {employeeInfo?.last_name} {employeeInfo?.first_name}
                </span>
                <Badge
                  variant="secondary"
                  className={`capitalize ${employeeInfo?.user?.role === UserRole.DOCTOR ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}
                >
                  {employeeInfo?.user?.role}
                </Badge>
              </p>
              <p className="text-xs text-slate-600">
                {employeeInfo?.user?.email}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 items-center gap-2">
            <div className="flex flex-col">
              <span className="text-xs text-slate-500">Phone</span>
              <span className="text-sm font-medium text-slate-900">
                {employeeInfo?.phone || "N/A"}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-slate-500">CIN</span>
              <span className="text-sm font-medium uppercase text-slate-900">
                {employeeInfo?.cin || "N/A"}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-slate-500">Status</span>
              <span>
                <Badge
                  variant="secondary"
                  className={
                    employeeInfo?.is_active
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }
                >
                  {employeeInfo?.is_active ? "Active" : "Inactive"}
                </Badge>
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-slate-500">Joined</span>
              <span className="text-sm font-medium text-slate-900">
                {employeeInfo?.created_at
                  ? new Date(employeeInfo.created_at).toLocaleDateString()
                  : "-"}
              </span>
            </div>

            {doctor && (
              <>
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500">Specialty</span>
                  <span className="text-sm font-medium text-slate-900">
                    {doctor.specialty?.name || "N/A"}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs text-slate-500">Language</span>
                  <span className="text-sm font-medium text-slate-900">
                    {doctor.language || "N/A"}
                  </span>
                </div>

                <div className="col-span-2 flex flex-col">
                  <span className="text-xs text-slate-500">Education</span>
                  <span className="text-sm font-medium text-slate-900">
                    {doctor.education || "N/A"}
                  </span>
                </div>

                <div className="col-span-2 flex flex-col">
                  <span className="text-xs text-slate-500">About</span>
                  <span className="text-sm text-slate-900">
                    {doctor.about || "N/A"}
                  </span>
                </div>

                <div className="col-span-2 flex flex-col">
                  <span className="text-xs text-slate-500">Bio</span>
                  <span className="text-sm text-slate-900">
                    {doctor.bio || "N/A"}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export const ModalUpdate = ({ id, role }: { id: string; role: UserRole }) => {
  const [employeeInfo, setEmployeeInfo] = useState<
    DoctorType | ReceptionType | null
  >(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<staffUpdtaeFormSchemaType>({
    resolver: zodResolver(staffUpdtaeFormSchema),
    defaultValues: {
      first_name: employeeInfo?.first_name || "",
      last_name: employeeInfo?.last_name || "",
      email: employeeInfo?.user?.email || "",
      //   password: "",
    },
  });

  useEffect(() => {
    const getEmployeeInfo = async () => {
      const response =
        role === UserRole.DOCTOR
          ? await api.get(`/doctor/${id}`).then((res) => res.data)
          : await api.get(`/reception/${id}`).then((res) => res.data);

        console.log("Employee info:", response.data);
      setEmployeeInfo(response.data);
      reset({
        first_name: response.data.first_name || "",
        last_name: response.data.last_name || "",
        email: response.data.user?.email || "",
      });
    };

    getEmployeeInfo();
  }, [id, role]);

  const onUpdate = async (data: staffUpdtaeFormSchemaType) => {
    const payload = {
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
    };

    try {
      const res = await (
        role === UserRole.DOCTOR
          ? api.patch(`/doctor/register/${employeeInfo?.user?.id}`, payload)
          : api.patch(`/reception/register/${employeeInfo?.user?.id}`, payload)
      ).then((res) => res.data);

      toast.success(
        `Successfully updated ${role === UserRole.DOCTOR ? "doctor" : "reception staff"}`,
      );
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || "Something went wrong";
        toast.error(
          `Error updating ${role === UserRole.DOCTOR ? "doctor" : "reception staff"}: ${message}`,
        );
        console.error("Error updating employee:", error);
      } else {
        console.error("Unexpected error:", error);
      }
    }
  };

  return (
    <Dialog>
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
            Update Employee profile information here.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="flex flex-col items-start justify-start gap-2 sm:flex-row sm:items-center">
            <Avatar size="default" className="h-12 w-12">
              <AvatarImage src={employeeInfo?.photo_url} alt="profile" />
              <AvatarFallback>
                {employeeInfo?.first_name?.[0]?.toUpperCase()}
                {employeeInfo?.last_name?.[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-start justify-start">
              <p className="text-sm font-bold flex items-center gap-1 capitalize text-slate-900">
                <span>
                  {employeeInfo?.user?.role === UserRole.DOCTOR && "Dr."}{" "}
                  {employeeInfo?.last_name} {employeeInfo?.first_name}
                </span>
                <Badge
                  variant="secondary"
                  className={`capitalize ${employeeInfo?.user?.role === UserRole.DOCTOR ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}
                >
                  {employeeInfo?.user?.role}
                </Badge>
              </p>
              <p className="text-xs text-slate-600">
                {employeeInfo?.user?.email}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onUpdate)} className="w-full">
            <FieldGroup>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <Field>
                  <FieldLabel htmlFor="first-name">First Name</FieldLabel>
                  <Input {...register("first_name")} />
                  {errors.first_name && (
                    <FieldError errors={[errors.first_name]} />
                  )}
                </Field>

                <Field>
                  <FieldLabel htmlFor="last-name">Last Name</FieldLabel>
                  <Input {...register("last_name")} />
                  {errors.last_name && (
                    <FieldError errors={[errors.last_name]} />
                  )}
                </Field>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input {...register("email")} />
                  {errors.email && <FieldError errors={[errors.email]} />}
                </Field>
              </div>

              <Field
                orientation="horizontal"
                className="justify-end border-t border-slate-100 pt-5"
              >
                <div className="flex items-center justify-end gap-2">
                  <DialogClose
                    render={<Button className="btnGhost">Cancel</Button>}
                  />
                  <Button
                    className="btnPrimary"
                    onClick={handleSubmit(onUpdate)}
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
              </Field>
            </FieldGroup>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};