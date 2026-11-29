import {
  LuBriefcaseMedical,
  LuConciergeBell,
  LuInfo,
  LuSave,
  LuSquarePen,
  LuTrash,
  LuTriangleAlert,
  LuUserPlus,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import { useEffect, useState } from "react";
import {
  UserRole,
  type DoctorType,
  type ReceptionType,
} from "@/types/UsersTypes";
import api from "@/APIs/api";
import { toast } from "react-toastify";
import { useAuth } from "@/context/useAuth";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Spinner } from "@/components/ui/spinner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTrigger,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import axios from "axios";
import { Controller, useForm } from "react-hook-form";
import {
  staffFormSchema,
  staffUpdtaeFormSchema,
  type staffFormSchemaType,
  type staffUpdtaeFormSchemaType,
} from "@/types/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { StateCard } from "@/components/custom-ui/StateCard";
import { DashTitle } from "@/components/custom-ui/DashTitle";

type CardList = {
  title: string;
  subtitle: string;
  number: number;
  Icon: IconType;
  primary: boolean;
};

const ModalDelete = ({ id, role }: { id: string; role: UserRole }) => {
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

const ModalInfo = ({ id, role }: { id: string; role: UserRole }) => {
  const [employeeInfo, setEmployeeInfo] = useState<
    DoctorType | ReceptionType | null
  >(null);

  useEffect(() => {
    const getEmployeeInfo = async () => {
      const response =
        role === UserRole.DOCTOR
          ? await api.get(`/doctor/${id}`).then((res) => res.data)
          : await api.get(`/reception/${id}`).then((res) => res.data);

      //   console.log("Employee info:", response.data);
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

const ModalUpdate = ({ id, role }: { id: string; role: UserRole }) => {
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

export default function StaffPage() {
  const { profile } = useAuth();
  const [filterBy, setFilterBy] = useState("All");

  const {
    register,
    reset,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<staffFormSchemaType>({
    resolver: zodResolver(staffFormSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      role: "doctor",
    },
  });

  const [doctors, setDoctors] = useState<DoctorType[]>([]);
  const [receptions, setReceptions] = useState<ReceptionType[]>([]);

  const onSubmit = async (data: staffFormSchemaType) => {
    if (!profile || !profile.id) {
      toast.error("User profile not found. Please log in again.");
      return;
    }

    if (!("clinic" in profile) || profile.clinic?.id === null) {
      toast.error("You don't have a clinic yet. Please create one first.");
      return;
    }
    const clinicId = profile.clinic?.id;
    const { role, ...dataToSubmit } = data;

    try {
      const response = (
        role === UserRole.DOCTOR
          ? await api.post(`/doctor/register`, {
              clinic_id: clinicId,
              ...dataToSubmit,
            })
          : await api.post(`/reception/register`, {
              clinic_id: clinicId,
              ...dataToSubmit,
            })
      ).data;

      toast.success(
        `${role === UserRole.DOCTOR ? "Doctor" : "Reception staff"} registered successfully!`,
      );
      if (role === UserRole.DOCTOR) {
        const newDoctor: DoctorType = response.data.doctor;
        newDoctor.user = response.data.user;
        setDoctors((prev) => [...prev, newDoctor]);
      } else {
        const newReception: ReceptionType = response.data.reception;
        newReception.user = response.data.user;
        setReceptions((prev) => [...prev, newReception]);
      }
      reset();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || "";
        toast.error(
          `Error registering ${role === UserRole.DOCTOR ? "doctor" : "reception staff"}: ${message}`,
        );
      } else {
        console.log(`Error registering:`);
        console.error(error);
        toast.error(
          `Error registering ${role === UserRole.DOCTOR ? "doctor" : "reception staff"}`,
        );
      }
    }
  };

  useEffect(() => {
    const getStaff = async () => {
      if (!profile) return;

      const clinicId = "clinic" in profile ? profile.clinic?.id : null;
      if (!clinicId) return;

      if (!profile || !("clinic" in profile) || profile.clinic?.id === null) {
        toast.info("you don't have a clinic yet, please create one first");
        return;
      }

      try {
        const resDoctors = await api
          .get(`/doctor/clinic/${clinicId}`)
          .then((res) => res.data)
          .catch((err) => {
            toast.error("Error fetching doctors");
            console.error("Error fetching doctors:", err);
            throw err;
          });

        setDoctors(resDoctors.data);
        const resReception = await api
          .get(`/reception/clinic/${profile?.clinic?.id}`)
          .then((res) => res.data)
          .catch((err) => {
            toast.error("Error fetching reception staff");
            console.error("Error fetching reception staff:", err);
            throw err;
          });

        setReceptions(resReception.data);
      } catch (error) {
        console.error("Error fetching staff:", error);
      }
    };

    getStaff();
  }, [profile]);

  const staffOverview: CardList[] = [
    {
      title: "Total staff",
      subtitle: "4 active right now",
      number: doctors.length + receptions.length,
      Icon: LuUserPlus,
      primary: true,
    },
    {
      title: "Doctors",
      subtitle: "Each doctor has a room and a private account",
      number: doctors.length,
      Icon: LuBriefcaseMedical,
      primary: false,
    },
    {
      title: "Reception",
      subtitle: "Front desk and billing",
      number: receptions.length,
      Icon: LuConciergeBell,
      primary: false,
    },
  ];

  return (
    <>
      {/* <div className="flex flex-col justify-between items-center gap-10"> */}

      <DashTitle
        subtitle="staff"
        title="Clinic staff"
        Description="Register doctors and reception staff, and control who can sign in."
      />

      {profile && "clinic" in profile && profile.clinic ? (
        <div className="-mt-12 px-6 pb-18 md:px-12 flex flex-col justify-between items-center gap-10">
          <div className="w-full flex flex-col md:flex-row items-start justify-between gap-5">
            {staffOverview.map((ele, key) => {
              return (
                <StateCard
                  key={key}
                  title={ele.title}
                  subtitle={ele.subtitle}
                  number={ele.number}
                  Icon={ele.Icon}
                  primary={ele.primary}
                />
              );
            })}
          </div>

          <Card className="w-full globale-card-style">
            <CardHeader className="flex w-full flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <CardTitle className="text-lg font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-xl">
                  Team <span className="text-[#1a6cfe]">members</span>
                </CardTitle>
                <CardDescription className="mt-1 text-sm text-slate-500">
                  Everyone who can sign in to Al Amal Clinic.
                </CardDescription>
              </div>

              <Tabs
                value={filterBy}
                onValueChange={(v) => setFilterBy(v as typeof filterBy)}
                className="w-full sm:w-auto"
              >
                <TabsList className="w-full sm:w-auto">
                  <TabsTrigger value="All" className="cursor-pointer">
                    All
                  </TabsTrigger>
                  <TabsTrigger
                    value={UserRole.DOCTOR}
                    className="cursor-pointer"
                  >
                    Doctors
                  </TabsTrigger>
                  <TabsTrigger
                    value={UserRole.RECEPTION_EMPLOYEE}
                    className="cursor-pointer"
                  >
                    Reception
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>

            <CardContent>
              <div className="w-full overflow-x-auto rounded-xl">
                <table className="w-full">
                  <thead>
                    <tr className="border-y-2 border-slate-200">
                      <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                        EMPLOYEE
                      </th>
                      <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                        ROLE
                      </th>
                      <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                        STATUS
                      </th>
                      <th className="px-4 py-3 text-end text-xs font-bold uppercase tracking-wider text-slate-500">
                        ACTIONS
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {doctors.length + receptions.length !== 0 ? (
                      <>
                        {[...doctors, ...receptions].map((ele, idx) => {
                          if (
                            filterBy !== "All" &&
                            ele?.user?.role.toString() !== filterBy
                          )
                            return null;

                          return (
                            <tr
                              key={idx}
                              className="border-b border-slate-100 transition-colors last:border-b-0 hover:bg-slate-50"
                            >
                              <td className="px-4 py-3">
                                {/* flex moved to an inner div: display:flex on a <td> breaks table layout */}
                                <div className="flex items-start gap-2 text-sm font-medium text-slate-900">
                                  <Avatar>
                                    <AvatarImage
                                      src={`http://localhost:3000${ele.photo_url}`}
                                      alt="profile"
                                    />
                                    <AvatarFallback>
                                      {ele?.first_name[0].toUpperCase()}
                                      {ele?.last_name[0].toUpperCase()}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div className="flex flex-col items-start justify-between">
                                    <p className="text-sm font-bold capitalize">
                                      {ele?.user?.role === UserRole.DOCTOR &&
                                        "Dr."}{" "}
                                      {ele.last_name} {ele.first_name}
                                    </p>
                                    <p className="text-xs text-slate-600">
                                      {ele?.user?.email}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm capitalize text-slate-600">
                                {ele?.user?.role === UserRole.DOCTOR ? (
                                  <Badge
                                    variant="secondary"
                                    className="bg-blue-100 text-blue-800"
                                  >
                                    Doctor
                                  </Badge>
                                ) : (
                                  <Badge
                                    variant="secondary"
                                    className="bg-green-100 text-green-800"
                                  >
                                    Reception
                                  </Badge>
                                )}
                              </td>
                              <td className="px-4 py-3 text-sm capitalize text-slate-600">
                                {ele.is_active ? "Active" : "On leave"}
                              </td>
                              <td className="whitespace-nowrap px-4 py-3 text-end">
                                <ModalInfo id={ele.id} role={ele.user?.role} />
                                <ModalUpdate
                                  id={ele.id}
                                  role={ele.user?.role}
                                />
                                <ModalDelete
                                  id={ele.id}
                                  role={ele.user?.role}
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </>
                    ) : (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-4 py-3 text-center text-sm text-slate-500"
                        >
                          No employees found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="w-full globale-card-style">
            <CardHeader>
              <CardTitle className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
                Register <span className="text-[#1a6cfe]">employee</span>
              </CardTitle>
              <CardDescription className="mt-1 text-sm text-slate-500">
                Create an account for emplyee.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="w-full">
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

                    <Field>
                      <FieldLabel htmlFor="password">Password</FieldLabel>
                      <Input {...register("password")} />
                      {errors.password && (
                        <FieldError errors={[errors.password]} />
                      )}
                    </Field>
                  </div>

                  <Controller
                    name="role"
                    control={control}
                    render={({ field, fieldState }) => (
                      <FieldSet className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <FieldLegend variant="label">Employee Role</FieldLegend>
                        <RadioGroup
                          value={field.value}
                          onValueChange={field.onChange}
                          className="flex flex-row gap-6"
                        >
                          <Field orientation="horizontal" className="w-auto">
                            <RadioGroupItem
                              value={UserRole.RECEPTION_EMPLOYEE}
                              id="role-reception"
                            />
                            <FieldLabel
                              htmlFor="role-reception"
                              className="font-normal"
                            >
                              Reception employee
                            </FieldLabel>
                          </Field>
                          <Field orientation="horizontal" className="w-auto">
                            <RadioGroupItem
                              value={UserRole.DOCTOR}
                              id="role-doctor"
                            />
                            <FieldLabel
                              htmlFor="role-doctor"
                              className="font-normal"
                            >
                              Doctor employee
                            </FieldLabel>
                          </Field>
                        </RadioGroup>
                        {fieldState.error && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </FieldSet>
                    )}
                  />

                  <Field
                    orientation="horizontal"
                    className="justify-end border-t border-slate-100 pt-5"
                  >
                    <Button
                      type="submit"
                      className="btnPrimary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <Spinner />
                          Saving...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <LuSave />
                          Save
                        </span>
                      )}
                    </Button>
                  </Field>
                </FieldGroup>
              </form>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="w-full flex flex-col items-center justify-center gap-5">
          <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
            You don't have a clinic yet.
          </h2>
          <p className="text-sm text-gray-500">
            Please create a clinic to manage your staff and working hours.
          </p>
          <Link
            to="/dashboard/clinic-admin/clinic"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            Create a clinic
          </Link>
        </div>
      )}
      {/* </div> */}
    </>
  );
}
