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

type DayHours = {
  id?: string;
  day: string;
  startTime: string;
  endTime: string;
  isActive: boolean;
};

interface EmployeeWorkingHours extends User {
  WorkingHours: WorkingHourEmployee[];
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

  const [ClinicSchedules, setClinicSchedules] = useState<WorkingHourClinic[]>(
    [],
  );
  const [employeeSchedules, setEmployeeSchedules] = useState<
    EmployeeWorkingHours[]
  >([]);

  const [clinicDoctors, setClinicDoctors] = useState<DoctorType[]>([]);
  const [clinicreceptions, setClinicreceptions] = useState<ReceptionType[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<
    DoctorType | ReceptionType | null
  >(null);

  const [selectdEmployeeWorkingHours, setSelectedEmployeeWorkingHours] =
    useState<WorkingHourEmployee[]>([]);

  const handleSelectEmployee = (employee: DoctorType | ReceptionType) => {
    console.log("Selected employee:", employee);
    setSelectedEmployee(employee);
    setSelectedEmployeeWorkingHours(null);
    if (employee && !employee.user_id) return;

    const userId = employee?.user_id;

    try {
      const res = api
        .get(`/working-hours/employee/ByEmpoyee/${userId}`)
        .then((res) => res.data)
        .catch((err) => {
          toast.error("Error fetching employee working hours");
          throw err;
        });

      setSelectedEmployeeWorkingHours(res?.data || null);
    } catch (error) {
      if (error?.response)
        console.error("Error fetching employee working hours:", error.response);
      else console.error("Error fetching employee working hours:", error);
    }
    setSelectedEmployee(employee);
    setSelectedEmployeeWorkingHours(null);
  };

  useEffect(() => {
    const getSchedules = async () => {
      if (!profile) return;

      const clinicId = "clinic" in profile ? profile.clinic?.id : null;
      if (!clinicId) return;

      try {
        const resClinic = await api
          .get(`/working-hours/clinic/byClinic/${clinicId}`)
          .then((res) => res.data)
          .catch((err) => {
            toast.error("Error fetching clinic schedules");
            throw err;
          });

        setClinicSchedules(resClinic?.data || []);
        console.log("Clinic schedules fetched:", resClinic?.data);

        const resEmployee = await api
          .get(`/working-hours/employee/clinic/${clinicId}`)
          .then((res) => res.data)
          .catch((err) => {
            toast.error("Error fetching employee schedules");
            throw err;
          });

        setEmployeeSchedules(resEmployee?.data || []);
        console.log("Employee schedules fetched:", resEmployee?.data);
      } catch (error) {
        if (error?.response)
          console.error("Error in getSchedules:", error.response);
        else console.error("Error in getSchedules:", error);
      }
    };

    const getClinic = async () => {
      if (!profile) return;

      const clinicId = "clinic" in profile ? profile.clinic?.id : null;
      if (!clinicId) return;

      try {
        const res = await api
          .get(`/clinic/${clinicId}`)
          .then((res) => res.data)
          .catch((err) => {
            toast.error("Error fetching clinic data");
            console.error("Error fetching clinic data:", err);
            return null;
          });

        const { doctors, receptions, created_by, ...restClinicData } =
          res?.data || {};

        console.log("Clinic data fetched:", restClinicData);
        console.log("Doctors:", doctors);
        console.log("Receptions:", receptions);
        console.log("Created by:", created_by);

        setProfile((prevProfile) => {
          if (!prevProfile) return prevProfile;

          return {
            ...prevProfile,
            clinic: restClinicData || null,
          };
        });

        setClinicDoctors(doctors || []);
        setClinicreceptions(receptions || []);
      } catch (error) {
        if (error?.response)
          console.error("Error in getClinic:", error.response);
        else console.error("Error in getClinic:", error);
      }
    };

    getClinic();
    getSchedules();
  }, []);

  const [clinicWeek, setClinicWeek] = useState<DayHours[]>([
    {
      clinic_id: "",
      day: "Monday",
      startTime: "",
      endTime: "",
      isActive: true,
    },
    {
      clinic_id: "",
      day: "Tuesday",
      startTime: "",
      endTime: "",
      isActive: true,
    },
    {
      clinic_id: "",
      day: "Wednesday",
      startTime: "",
      endTime: "",
      isActive: true,
    },
    {
      clinic_id: "",
      day: "Thursday",
      startTime: "",
      endTime: "",
      isActive: true,
    },
    {
      clinic_id: "",
      day: "Friday",
      startTime: "",
      endTime: "",
      isActive: true,
    },
    {
      clinic_id: "",
      day: "Saturday",
      startTime: "",
      endTime: "",
      isActive: false,
    },
    {
      clinic_id: "",
      day: "Sunday",
      startTime: "",
      endTime: "",
      isActive: false,
    },
  ]);

  return (
    <>
      <div className="p-3 sm:p-5 flex flex-col justify-between items-center gap-10">
        <Card className="w-full rounded-2xl border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-poppins text-3xl font-extrabold capitalize text-slate-900 sm:text-4xl">
              Working <span className="text-[#1a6cfe]">hours</span>
            </CardTitle>
            <CardDescription>
              Set when the clinic is open and when each employee works. Patients
              can only book inside these hours.
            </CardDescription>
          </CardHeader>
        </Card>

        {profile && "clinic" in profile && profile.clinic ? (
          <>
            <Card className="w-full rounded-2xl border-slate-200 shadow-sm">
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
                      <TableHead>TableHeadU</TableHead>
                      <TableHead>FRI</TableHead>
                      <TableHead>SAT</TableHead>
                      <TableHead>SUN</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="w-full">
                    {ClinicSchedules && (
                      <TableRow>
                        <TableCell>
                          {profile?.clinic?.name ?? "Clinic Name"}
                        </TableCell>

                        {DAYS.map((day) => {
                          const slotOfDay = ClinicSchedules.find(
                            (ele) => ele.day_of_week === day,
                          );
                          return (
                            <TableCell key={day}>
                              {slotOfDay ? (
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

                    {employeeSchedules.length > 0 ? (
                      employeeSchedules.map((ele, index) => {
                        return (
                          <TableRow key={index}>
                            <TableCell>
                              {clinicDoctors.find((doc) => doc.id === ele.id)
                                ?.name ||
                                clinicreceptions.find(
                                  (rec) => rec.id === ele.id,
                                )?.name ||
                                "Unknown"}
                            </TableCell>

                            {DAYS.map((day) => {
                              const slotOfDay = ele.WorkingHours.find(
                                (ele) => ele.day_of_week === day,
                              );
                              return (
                                <TableCell key={day}>
                                  {slotOfDay ? (
                                    <Badge
                                      variant="default"
                                      className={`capitalize ${ele.role === UserRole.DOCTOR ? "bg-blue-300 text-blue-700" : "bg-green-300 text-green-700"} w-full text-center mx-auto`}
                                    >
                                      {slotOfDay.start_time} -{" "}
                                      {slotOfDay.end_time}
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
                        );
                      })
                    ) : (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center">
                          No employee schedules available.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="w-full rounded-2xl border-slate-200 shadow-sm">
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
                    const updateDay = (changes: Partial<typeof ele>) =>
                      setClinicWeek((prev) =>
                        prev.map((d, i) =>
                          i === idx ? { ...d, ...changes } : d,
                        ),
                      );

                    return (
                      <div
                        key={ele.day}
                        className="flex flex-wrap items-center gap-3 px-4 py-3 transition-colors hover:bg-slate-50 sm:px-6"
                      >
                        <div className="flex w-36 shrink-0 items-center gap-3">
                          <Switch
                            id={`day-${idx}`}
                            checked={ele.isActive}
                            onCheckedChange={(checked) =>
                              updateDay({ isActive: checked })
                            }
                            className="data-[state=checked]:bg-[#1a6cfe]"
                          />
                          <Label
                            htmlFor={`day-${idx}`}
                            className={`cursor-pointer text-sm font-bold ${
                              ele.isActive ? "text-slate-900" : "text-slate-400"
                            }`}
                          >
                            {ele.day}
                          </Label>
                        </div>

                        {ele.isActive ? (
                          <div className="flex min-w-0 flex-1 items-center gap-2">
                            <Input
                              type="time"
                              aria-label={`${ele.day} start time`}
                              value={ele.startTime}
                              onChange={(e) =>
                                updateDay({ startTime: e.target.value })
                              }
                              className="h-9.5 min-w-0 flex-1 rounded-xl border-slate-200 bg-[#F5F8FF] text-[13px] text-slate-800 transition focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-blue-100"
                            />
                            <span className="text-xs font-medium text-slate-400">
                              to
                            </span>
                            <Input
                              type="time"
                              aria-label={`${ele.day} end time`}
                              value={ele.endTime}
                              onChange={(e) =>
                                updateDay({ endTime: e.target.value })
                              }
                              className="h-9.5 min-w-0 flex-1 rounded-xl border-slate-200 bg-[#F5F8FF] text-[13px] text-slate-800 transition focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-blue-100"
                            />
                            <Button
                              type="submit"
                              className="bg-[#1a6cfe] hover:bg-[#1a6cfe]/90"
                              disabled={true}
                            >
                              {false ? (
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
                        ) : (
                          <span className="text-xs font-medium text-slate-400">
                            Closed
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="w-full rounded-2xl border-slate-200 shadow-sm">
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
                <div className="col-span-1 flex flex-col gap-2">
                  {[...clinicDoctors, ...clinicreceptions].map(
                    (employee, idx) => {
                      return (
                        <Card
                          key={idx}
                          className="w-full cursor-pointer hover:shadow-md hover:border-blue-300"
                          onClick={() => handleSelectEmployee(employee)}
                        >
                          <CardContent className="flex items-center gap-4">
                            <Avatar size="sm" className="h-20 w-20 shrink-0">
                              <AvatarImage
                                src={`http://localhost:3000${employee?.photo_url}`}
                                alt="Profile picture"
                              />
                              <AvatarFallback>
                                {employee?.first_name[0] ?? ""}{" "}
                                {employee?.last_name[0] ?? ""}
                              </AvatarFallback>
                            </Avatar>
                            {employee.first_name} {employee.last_name}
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
                            {clinicWeek.map((ele, idx) => {
                              const updateDay = (
                                changes: Partial<typeof ele>,
                              ) =>
                                setClinicWeek((prev) =>
                                  prev.map((d, i) =>
                                    i === idx ? { ...d, ...changes } : d,
                                  ),
                                );

                              return (
                                <div
                                  key={ele.day}
                                  onSubmit={(e) => {
                                    e.preventDefault();
                                    // Handle form submission logic here
                                  }}
                                  className="flex flex-wrap items-center gap-3 px-4 py-3 transition-colors hover:bg-slate-50 sm:px-6"
                                >
                                  <div className="flex w-36 shrink-0 items-center gap-3">
                                    <Switch
                                      id={`day-${idx}`}
                                      checked={ele.isActive}
                                      onCheckedChange={(checked) =>
                                        updateDay({ isActive: checked })
                                      }
                                      className="data-[state=checked]:bg-[#1a6cfe]"
                                    />
                                    <Label
                                      htmlFor={`day-${idx}`}
                                      className={`cursor-pointer text-sm font-bold ${
                                        ele.isActive
                                          ? "text-slate-900"
                                          : "text-slate-400"
                                      }`}
                                    >
                                      {ele.day}
                                    </Label>
                                  </div>

                                  {ele.isActive ? (
                                    <div className="flex min-w-0 flex-1 items-center gap-2">
                                      <Input
                                        type="time"
                                        aria-label={`${ele.day} start time`}
                                        value={ele.startTime}
                                        onChange={(e) =>
                                          updateDay({
                                            startTime: e.target.value,
                                          })
                                        }
                                        className="h-9.5 min-w-0 flex-1 rounded-xl border-slate-200 bg-[#F5F8FF] text-[13px] text-slate-800 transition focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-blue-100"
                                      />
                                      <span className="text-xs font-medium text-slate-400">
                                        to
                                      </span>
                                      <Input
                                        type="time"
                                        aria-label={`${ele.day} end time`}
                                        value={ele.endTime}
                                        onChange={(e) =>
                                          updateDay({ endTime: e.target.value })
                                        }
                                        className="h-9.5 min-w-0 flex-1 rounded-xl border-slate-200 bg-[#F5F8FF] text-[13px] text-slate-800 transition focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-blue-100"
                                      />
                                      <Button
                                        type="submit"
                                        className="bg-[#1a6cfe] hover:bg-[#1a6cfe]/90"
                                        disabled={true}
                                      >
                                        {false ? (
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
                                  ) : (
                                    <span className="text-xs font-medium text-slate-400">
                                      Closed
                                    </span>
                                  )}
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
          </>
        ) : (
          <div className="w-full flex flex-col items-center justify-center gap-5">
            <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
              You don't have a clinic yet.
            </h2>
            <p className="text-sm text-gray-500">
              Please create a clinic to manage your staff and working hours.
            </p>
            <Link
              to="clinic"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Create a clinic
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
