import { Switch } from "@/components/ui/switch";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/useAuth";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  UserRole,
  weekDays,
  type DoctorType,
  type ReceptionType,
  type WorkingHourClinic,
  type WorkingHourEmployee,
} from "@/types/UsersTypes";
import api from "@/APIs/api";
import { toast } from "react-toastify";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { LuSave } from "react-icons/lu";
import { Spinner } from "@/components/ui/spinner";
import type { User } from "@/types/auth";
import axios from "axios";

interface EmployeeWorkingHours {
  user_id: User["id"];
  email: User["email"];
  role: User["role"];
  workingHours: WorkingHourEmployee[];
}

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function WorkingHours() {
  const { profile, setProfile } = useAuth();
  const [saving, setSaving] = useState(false);

  const buildClinicWeek = (api: WorkingHourClinic[]) => {
    const clinicId = profile && "clinic" in profile && profile?.clinic?.id;
    if (!clinicId) return [];
    return DAYS.map((day) => {
      const row = api.find((r) => r.day_of_week === day);
      return {
        id: row?.id ?? "",
        clinic_id: clinicId,
        day_of_week: day as weekDays,
        start_time: row?.start_time ?? "00:00",
        end_time: row?.end_time ?? "00:00",
        is_working: row ? String(row.is_working) === "true" : false,
        created_at: row?.created_at ?? new Date(),
        updated_at: row?.updated_at ?? new Date(),
      };
    });
  };

  const buildEmployeeWeek = (
    api: WorkingHourEmployee[],
    employee: DoctorType | ReceptionType | null,
  ) => {
    const clinicId = profile && "clinic" in profile && profile?.clinic?.id;

    if (!clinicId || !employee) return [];

    return DAYS.map((day) => {
      const row: WorkingHourEmployee | null =
        api.find((r) => r.day_of_week === day) || null;
      return {
        id: row?.id ?? "",
        clinic_id: clinicId,
        user_id: row?.user_id ?? employee?.user_id ?? "",
        day_of_week: day as weekDays,
        start_time: row?.start_time ?? "00:00",
        end_time: row?.end_time ?? "00:00",
        is_working: row ? String(row.is_working) === "true" : false,
        created_at: row?.created_at ?? new Date(),
        updated_at: row?.updated_at ?? new Date(),
      };
    });
  };

  const [employeeSchedules, setEmployeeSchedules] = useState<
    EmployeeWorkingHours[]
  >([]);
  const [clinicWeek, setClinicWeek] = useState<WorkingHourClinic[]>(() =>
    buildClinicWeek([]),
  );

  const [clinicDoctors, setClinicDoctors] = useState<DoctorType[]>([]);
  const [clinicReceptions, setClinicReceptions] = useState<ReceptionType[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<
    DoctorType | ReceptionType | null
  >(null);

  const [selectedEmployeeWeek, setSelectedEmployeeWeek] = useState<
    WorkingHourEmployee[]
  >(buildEmployeeWeek([], null));

  const handleSelectEmployee = async (employee: DoctorType | ReceptionType) => {
    setSelectedEmployee(employee);
    setSelectedEmployeeWeek(buildEmployeeWeek([], employee));
    if (!employee.user_id) return;

    try {
      const res = await api.get(
        `/working-hours/employee/ByEmpoyee/${employee.user_id}`,
      );
      setSelectedEmployeeWeek(
        buildEmployeeWeek(res.data?.data || [], employee),
      );
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(
          `Error fetching working hours for ${employee.first_name} ${employee.last_name}: ${error.response.data.message}`,
        );
      } else {
        toast.error(
          `Error fetching working hours for ${employee.first_name} ${employee.last_name}`,
        );
        console.error(
          `Error fetching working hours for ${employee.first_name} ${employee.last_name}:`,
          error,
        );
      }
    }
  };

  const updateClinicDay = (
    dayIdx: weekDays,
    changes: Partial<WorkingHourClinic | WorkingHourEmployee>,
  ) =>
    setClinicWeek((prev) =>
      prev.map((d) => (d.day_of_week === dayIdx ? { ...d, ...changes } : d)),
    );

  const updateEmployeeDay = (
    dayIdx: weekDays,
    changes: Partial<WorkingHourClinic | WorkingHourEmployee>,
  ) =>
    setSelectedEmployeeWeek((prev) =>
      prev.map((d) => (d.day_of_week === dayIdx ? { ...d, ...changes } : d)),
    );

  const onSubmitEmployeeDate = async (day: weekDays) => {
    if (!selectedEmployee) return;

    const dayData = selectedEmployeeWeek.find((d) => d.day_of_week === day);
    if (!dayData) {
      toast.error(`No data found for ${day}.`);
      return;
    }

    const clinic = clinicWeek.find(
      (d) => d.day_of_week === dayData.day_of_week && d.is_working === true,
    );
    if (!clinic) {
      toast.error(`Clinic not working for ${day}.`);
      return;
    }

    if (dayData.end_time <= dayData.start_time) {
      toast.error("End time must be after start time.");
      return;
    }

    if (
      clinic.start_time > dayData.start_time ||
      clinic.end_time < dayData.end_time
    ) {
      toast.error(
        `Employee working hours must be within clinic working hours: ${clinic.start_time} - ${clinic.end_time}.`,
      );
      return;
    }

    const { id, created_at, updated_at, ...payload } = dayData;

    try {
      setSaving(true);
      if (!id) {
        const res = await api.post(`/working-hours/employee/`, payload);
        const newId = res.data?.data?.id;
        if (newId) updateEmployeeDay(day, { id: newId });
        toast.success(`Working hours for ${day} saved successfully.`);
      } else {
        await api.patch(`/working-hours/employee/${id}`, payload);
        toast.success(`Working hours for ${day} updated successfully.`);
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(
          `Error saving working hours for ${day}: ${error.response.data.message}`,
        );
      } else {
        toast.error(`Error saving working hours for ${day}`);
        console.error(`Error saving working hours for ${day}:`, error);
      }
    } finally {
      setSaving(false);
    }
  };

  const onSubmitClinicDate = async (day: weekDays) => {
    if (!profile) {
      toast.error("Profile not found. Please log in again.");
      return;
    }

    const clinicId = "clinic" in profile ? profile.clinic?.id : null;
    if (!clinicId) {
      toast.error("You don't have a clinic yet, please create one.");
      return;
    }

    const dayData = clinicWeek.find((d) => d.day_of_week === day) || null;

    if (!dayData) {
      toast.error(`No data found for ${day}.`);
      return;
    }

    if (dayData.end_time <= dayData.start_time) {
      toast.error("End time must be after start time.");
      return;
    }

    const { id, created_at, updated_at, ...payload } = dayData;

    try {
      setSaving(true);
      if (dayData && !dayData.id) {
        await api.post(`/working-hours/clinic/`, payload).then((res) => {
          toast.success(`Working hours for ${day} saved successfully.`);
          updateClinicDay(day, { id: res.data.data.id });
        });
      } else if (dayData && dayData.id) {
        await api.patch(`/working-hours/clinic/${id}`, payload).then((res) => {
          toast.success(`Working hours for ${day} updated successfully.`);
          updateClinicDay(day, { id: res.data.data.id });
        });
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(
          `Error saving working hours for ${day}: ${error.response.data.message}`,
        );
      } else {
        toast.error(`Error saving working hours for ${day}`);
        console.error(`Error saving working hours for ${day}:`, error);
      }
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    const getSchedules = async () => {
      if (!profile) return;

      const clinicId = "clinic" in profile ? profile.clinic?.id : null;
      if (!clinicId) return;

      try {
        const resClinic = await api
          .get(`/working-hours/clinic/byClinic/${clinicId}`)
          .then((res) => res.data);

        setClinicWeek(buildClinicWeek(resClinic?.data || []));
        // console.log("Clinic schedules fetched:", resClinic?.data);
        // console.log(
        //   "Clinic week built:",
        //   buildClinicWeek(resClinic?.data || []),
        // );

        const resEmployee = await api
          .get(`/working-hours/employee/clinic/${clinicId}`)
          .then((res) => res.data);

        setEmployeeSchedules(resEmployee?.data || []);
        // console.log("Employee schedules fetched:", resEmployee?.data);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
          toast.error(
            `Error fetching schedules: ${error.response.data.message}`,
          );
        } else {
          toast.error("Error fetching schedules");
          console.error("Error fetching schedules:", error);
        }
      }
    };

    const getClinic = async () => {
      if (!profile) return;

      const clinicId = "clinic" in profile ? profile.clinic?.id : null;
      if (!clinicId) return;

      try {
        const res = await api
          .get(`/clinic/${clinicId}`)
          .then((res) => res.data);

        const { doctors, receptions, created_by, ...restClinicData } =
          res?.data || {};

        setProfile((prevProfile) => {
          if (!prevProfile) return prevProfile;

          return {
            ...prevProfile,
            clinic: restClinicData || null,
          };
        });

        const resDoctors = await api
          .get(`doctor/clinic/${clinicId}`)
          .then((res) => res.data);
        setClinicDoctors(resDoctors?.data || []);
        const resreceptions = await api
          .get(`reception/clinic/${clinicId}`)
          .then((res) => res.data);

        setClinicReceptions(resreceptions?.data || []);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
          toast.error(
            `Error fetching clinic data: ${error.response.data.message}`,
          );
        } else {
          toast.error("Error fetching clinic data");
          console.error("Error fetching clinic data:", error);
        }
      }
    };

    getClinic();
    getSchedules();
  }, []);

  return (
    <>
      {/* <div className="flex flex-col justify-between items-center gap-10"> */}
        <section className="w-full bg-[#e9f1ff] px-6 pb-22 pt-16 md:px-12">
          <div className="text-xs font-semibold tracking-[0.12em] text-[#3d5a99] uppercase">
            shift
          </div>
          <h1 className="mb-3.5 mt-3 text-[40px] font-extrabold leading-[1.1] tracking-tight md:text-5xl">
            Working <span className="text-[#1a6cfe]">hours</span>
          </h1>
          <p className="max-w-full text-base leading-relaxed text-ink-soft">
            Set when the clinic is open and when each employee works. Patients can only book inside these hours.
          </p>
        </section>

        {profile && "clinic" in profile && profile.clinic ? (
          <div className="-mt-12 px-6 pb-18 md:px-12 flex flex-col justify-between items-center gap-10">
            <Card className="w-full globale-card-style">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-900 sm:text-xl">
                  Clinic <span className="text-[#1a6cfe]">schedules</span>
                </CardTitle>
                <CardDescription>
                  see when the clinic is open and closed. Patients can only book
                  inside these hours.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-y-2 border-slate-200">
                      <TableHead>EMPLOYEE</TableHead>
                      <TableHead>MON</TableHead>
                      <TableHead>TUE</TableHead>
                      <TableHead>WED</TableHead>
                      <TableHead>THU</TableHead>
                      <TableHead>FRI</TableHead>
                      <TableHead>SAT</TableHead>
                      <TableHead>SUN</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="w-full">
                    {clinicWeek && clinicWeek.length > 0 && (
                      <TableRow>
                        <TableCell className="capitalize font-bold text-slate-900">
                          {"clinic" in profile && "name" in profile.clinic
                            ? profile?.clinic?.name.length > 20
                              ? `${profile?.clinic?.name.slice(0, 17)}...`
                              : profile?.clinic?.name
                            : "Unknown Clinic"}
                        </TableCell>

                        {DAYS.map((day) => {
                          const slotOfDay = clinicWeek.find(
                            (ele) => ele.day_of_week === day,
                          );

                          return (
                            <TableCell key={day}>
                              {slotOfDay &&
                              String(slotOfDay?.is_working) === "true" ? (
                                <Badge
                                  variant="default"
                                  className="capitalize bg-slate-300 text-slate-700 w-full text-center mx-auto"
                                >
                                  {slotOfDay.start_time} - {slotOfDay.end_time}
                                </Badge>
                              ) : (
                                <Badge
                                  variant="outline"
                                  className="capitalize text-slate-700 w-full text-center mx-auto"
                                >
                                  Day OFF
                                </Badge>
                              )}
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    )}

                    {[...clinicDoctors, ...clinicReceptions].length > 0 ? (
                      [...clinicDoctors, ...clinicReceptions].map(
                        (employee) => {
                          const currentEmployeeSchedule =
                            employeeSchedules.find(
                              (ele) => ele.user_id === employee.user_id,
                            ) || null;

                          const workingHours =
                            currentEmployeeSchedule?.workingHours ?? [];

                          const isDoctor =
                            employee.user.role === UserRole.DOCTOR;
                          const fullName = `${isDoctor ? "Dr. " : ""}${employee.first_name} ${employee.last_name}`;

                          return (
                            <TableRow key={employee?.user_id}>
                              <TableCell className="capitalize font-bold text-slate-900">
                                {fullName.length > 20
                                  ? `${fullName.slice(0, 17)}...`
                                  : fullName}
                              </TableCell>

                              {DAYS.map((day) => {
                                const slot = workingHours.find(
                                  (ele) => ele.day_of_week === day,
                                );
                                return (
                                  <TableCell key={day}>
                                    {slot &&
                                    String(slot.is_working) === "true" ? (
                                      <Badge
                                        variant="default"
                                        className={`mx-auto w-full text-center ${
                                          currentEmployeeSchedule?.role ===
                                          UserRole.DOCTOR
                                            ? "bg-blue-300 text-blue-700"
                                            : "bg-green-300 text-green-700"
                                        }`}
                                      >
                                        {slot.start_time} - {slot.end_time}
                                      </Badge>
                                    ) : (
                                      <Badge
                                        variant="outline"
                                        className="mx-auto w-full text-center text-slate-700"
                                      >
                                        Day OFF
                                      </Badge>
                                    )}
                                  </TableCell>
                                );
                              })}
                            </TableRow>
                          );
                        },
                      )
                    ) : (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center">
                          No employees in this clinic yet.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="w-full globale-card-style">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-900 sm:text-xl">
                  Week <span className="text-[#1a6cfe]">at a glance</span>
                </CardTitle>
                <CardDescription>
                  Who works when. Amber cells fall outside the clinic's opening
                  hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {clinicWeek.map((ele, idx) => {
                    return (
                      <div
                        key={`clinic-${ele.day_of_week}`}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-slate-50 sm:px-6"
                      >
                        <div className="flex w-36 shrink-0 items-center gap-3">
                          <Switch
                            id={`day-${idx}`}
                            checked={ele.is_working}
                            onCheckedChange={(checked) =>
                              updateClinicDay(ele.day_of_week, {
                                is_working: checked,
                              })
                            }
                            className="data-[state=checked]:bg-[#1a6cfe]"
                          />
                          <Label
                            htmlFor={`day-${idx}`}
                            className={`cursor-pointer text-sm font-bold ${
                              ele.is_working
                                ? "text-slate-900"
                                : "text-slate-400"
                            }`}
                          >
                            {ele.day_of_week}
                          </Label>
                        </div>

                        {ele.is_working ? (
                          <div className="flex min-w-0 flex-1 items-center gap-2">
                            <Input
                              type="time"
                              aria-label={`${ele.day_of_week} start time`}
                              value={ele.start_time}
                              onChange={(e) =>
                                updateClinicDay(ele.day_of_week, {
                                  start_time: e.target.value,
                                })
                              }
                              className="h-9.5 min-w-0 flex-1 rounded-xl border-slate-200 bg-[#F5F8FF] text-[13px] text-slate-800 transition focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-blue-100"
                            />
                            <span className="text-xs font-medium text-slate-400">
                              to
                            </span>
                            <Input
                              type="time"
                              aria-label={`${ele.day_of_week} end time`}
                              value={ele.end_time}
                              onChange={(e) =>
                                updateClinicDay(ele.day_of_week, {
                                  end_time: e.target.value,
                                })
                              }
                              className="h-9.5 min-w-0 flex-1 rounded-xl border-slate-200 bg-[#F5F8FF] text-[13px] text-slate-800 transition focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-blue-100"
                            />
                          </div>
                        ) : (
                          <span className="text-xs font-bold text-red-400">
                            Closed
                          </span>
                        )}
                        <Button
                          type="submit"
                          className="btnPrimary"
                          disabled={saving}
                          onClick={() => onSubmitClinicDate(ele.day_of_week)}
                        >
                          {saving ? (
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
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="w-full globale-card-style">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-900 sm:text-xl">
                  Employee <span className="text-[#1a6cfe]">schedules</span>
                </CardTitle>
                <CardDescription className="mt-1 text-sm text-slate-500">
                  Pick an employee to set their weekly hours and time off.
                  Doctors' hours decide which slots patients can book.
                </CardDescription>
              </CardHeader>

              <CardContent className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="col-span-2 lg:col-span-1 flex flex-col gap-2">
                  {[...clinicDoctors, ...clinicReceptions].map(
                    (employee, idx) => {
                      return (
                        <Card
                          key={idx}
                          className={`w-full cursor-pointer hover:border-blue-300 ${
                            selectedEmployee?.id === employee.id
                              ? "border-blue-500 shadow-md"
                              : "border-slate-200"
                          }`}
                          onClick={() => handleSelectEmployee(employee)}
                        >
                          <CardContent className="flex items-center gap-4">
                            <Avatar size="lg" className="h-20 w-20 shrink-0">
                              <AvatarImage
                                src={`http://localhost:3000${employee?.photo_url}`}
                                alt="Profile picture"
                              />
                              <AvatarFallback>
                                {employee?.first_name[0] ?? ""}{" "}
                                {employee?.last_name[0] ?? ""}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex w-full items-center justify-between gap-4">
                              <div className="flex flex-col">
                                <span className="font-medium text-slate-900">
                                  {employee.first_name} {employee.last_name}
                                </span>
                                <span className="text-sm text-slate-500">
                                  {employee.user?.email}
                                </span>
                              </div>
                              <div>
                                {employee.user?.role && (
                                  <Badge
                                    variant="secondary"
                                    className={`capitalize ${
                                      employee.user?.role === UserRole.DOCTOR
                                        ? "bg-blue-200 text-blue-700"
                                        : "bg-green-200 text-green-700"
                                    }`}
                                  >
                                    {employee.user?.role === UserRole.DOCTOR
                                      ? "Doctor"
                                      : "Reception"}
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    },
                  )}
                </div>
                <div className="col-span-2">
                  {selectedEmployee ? (
                    <div className="flex flex-col gap-4">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center justify-start flex-row gap-0">
                            <Avatar
                              size="default"
                              className="h-20 w-20 shrink-0"
                            >
                              <AvatarImage
                                src={`http://localhost:3000${selectedEmployee?.photo_url}`}
                                alt="Profile picture"
                              />
                              <AvatarFallback>
                                {selectedEmployee?.first_name[0] ?? ""}{" "}
                                {selectedEmployee?.last_name[0] ?? ""}
                              </AvatarFallback>
                            </Avatar>
                            <div className="ml-4 flex flex-col">
                              <span className="text-lg font-bold text-slate-900">
                                {selectedEmployee?.first_name}{" "}
                                {selectedEmployee?.last_name}
                              </span>
                              <span className="text-sm text-slate-500">
                                {selectedEmployee?.user?.email}
                              </span>
                            </div>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="divide-y divide-slate-100">
                            {selectedEmployeeWeek.map((ele, idx) => {
                              return (
                                <div
                                  key={`employee-${ele.day_of_week}`}
                                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-slate-50 sm:px-6"
                                >
                                  <div className="flex w-36 shrink-0 items-center gap-3">
                                    <Switch
                                      id={`day-${idx}`}
                                      checked={ele.is_working}
                                      onCheckedChange={(checked) =>
                                        updateEmployeeDay(ele.day_of_week, {
                                          is_working: checked,
                                        })
                                      }
                                      className="data-[state=checked]:bg-[#1a6cfe]"
                                    />
                                    <Label
                                      htmlFor={`day-${idx}`}
                                      className={`cursor-pointer text-sm font-bold ${
                                        ele.is_working
                                          ? "text-slate-900"
                                          : "text-slate-400"
                                      }`}
                                    >
                                      {ele.day_of_week}
                                    </Label>
                                  </div>

                                  {ele.is_working ? (
                                    <div className="flex min-w-0 flex-1 items-center gap-2">
                                      <Input
                                        type="time"
                                        aria-label={`${ele.day_of_week} start time`}
                                        value={ele.start_time}
                                        onChange={(e) => {
                                          updateEmployeeDay(ele.day_of_week, {
                                            start_time: e.target.value,
                                          });
                                        }}
                                        className="h-9.5 min-w-0 flex-1 rounded-xl border-slate-200 bg-[#F5F8FF] text-[13px] text-slate-800 transition focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-blue-100"
                                      />
                                      <span className="text-xs font-medium text-slate-400">
                                        to
                                      </span>
                                      <Input
                                        type="time"
                                        aria-label={`${ele.day_of_week} end time`}
                                        value={ele.end_time}
                                        onChange={(e) =>
                                          updateEmployeeDay(ele.day_of_week, {
                                            end_time: e.target.value,
                                          })
                                        }
                                        className="h-9.5 min-w-0 flex-1 rounded-xl border-slate-200 bg-[#F5F8FF] text-[13px] text-slate-800 transition focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-blue-100"
                                      />
                                    </div>
                                  ) : (
                                    <span className="text-xs font-medium text-red-500">
                                      Closed
                                    </span>
                                  )}
                                  <Button
                                    type="submit"
                                    className="btnPrimary"
                                    disabled={saving}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      onSubmitEmployeeDate(ele.day_of_week);
                                    }}
                                  >
                                    {saving ? (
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
                                </div>
                              );
                            })}
                          </form>
                        </CardContent>
                      </Card>
                    </div>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <p className="text-sm text-gray-500">
                        Please select an employee to view their schedule.
                      </p>
                    </div>
                  )}
                </div>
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
