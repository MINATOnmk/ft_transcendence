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
import type { Doctor } from "@/types/doctor";
import type {
  DoctorType,
  ReceptionType,
  WorkingHourEmployee,
} from "@/types/UsersTypes";
import api from "@/APIs/api";
import { toast } from "react-toastify";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@/types/auth";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { LuSave } from "react-icons/lu";
import { Spinner } from "@/components/ui/spinner";

type DayHours = {
  day: string;
  startTime: string;
  endTime: string;
  isActive: boolean;
};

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
  }, []);

  const [clinicWeek, setClinicWeek] = useState<DayHours[]>([
    { day: "Monday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Tuesday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Wednesday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Thursday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Friday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Saturday", startTime: "09:00", endTime: "13:00", isActive: false },
    { day: "Sunday", startTime: "09:00", endTime: "13:00", isActive: false },
  ]);

  const workingHoursClinic = [
    {
      id: "1abe4d97-2185-4cb3-b9f1-191a6dbdd45f",
      clinic_id: "4117e623-72b2-45e7-b263-1237723167b5",
      day_of_week: "Monday",
      start_time: "09:00",
      end_time: "17:00",
      is_working: true,
      created_at: "2026-11-09T11:47:07.132Z",
      updated_at: "2026-11-09T11:47:07.132Z",
    },
    {
      id: "1abe4d97-2185-4cb3-b9f1-191a6dbdd45f",
      clinic_id: "4117e623-72b2-45e7-b263-1237723167b5",
      day_of_week: "Tuesday",
      start_time: "09:00",
      end_time: "17:00",
      is_working: true,
      created_at: "2026-11-09T11:47:07.132Z",
      updated_at: "2026-11-09T11:47:07.132Z",
    },
    {
      id: "1abe4d97-2185-4cb3-b9f1-191a6dbdd45f",
      clinic_id: "4117e623-72b2-45e7-b263-1237723167b5",
      day_of_week: "Wednesday",
      start_time: "09:00",
      end_time: "17:00",
      is_working: true,
      created_at: "2026-11-09T11:47:07.132Z",
      updated_at: "2026-11-09T11:47:07.132Z",
    },
    {
      id: "1abe4d97-2185-4cb3-b9f1-191a6dbdd45f",
      clinic_id: "4117e623-72b2-45e7-b263-1237723167b5",
      day_of_week: "Thursday",
      start_time: "09:00",
      end_time: "17:00",
      is_working: true,
      created_at: "2026-11-09T11:47:07.132Z",
      updated_at: "2026-11-09T11:47:07.132Z",
    },
    {
      id: "1abe4d97-2185-4cb3-b9f1-191a6dbdd45f",
      clinic_id: "4117e623-72b2-45e7-b263-1237723167b5",
      day_of_week: "Saturday",
      start_time: "09:00",
      end_time: "17:00",
      is_working: true,
      created_at: "2026-11-09T11:47:07.132Z",
      updated_at: "2026-11-09T11:47:07.132Z",
    },
  ];

  const members = [
    {
      user: {
        id: "c4f94f76-0e91-48b4-9654-6b6b7bde7587",
        email: "jailyn_cremin5@gmail.com",
        role: "reception_employe",
        twoFactorEnabled: false,
        createdAt: "2026-11-09T11:48:26.728Z",
        updatedAt: "2026-11-09T11:48:26.728Z",
        WorkingHours: [
          {
            id: "70fe53ef-d6b9-4de7-9a7e-d2b82e66ceff",
            clinic_id: "d4d335d9-c0af-4f1a-8d5c-0032bc3d13d7",
            user_id: "c4f94f76-0e91-48b4-9654-6b6b7bde7587",
            day_of_week: "Monday",
            start_time: "1:52",
            end_time: "9:57",
            is_working: true,
            created_at: "2026-11-09T11:48:26.736Z",
            updated_at: "2026-11-09T11:48:26.736Z",
          },
          {
            id: "664d0a72-786a-435b-afa1-63d64721e181",
            clinic_id: "d4d335d9-c0af-4f1a-8d5c-0032bc3d13d7",
            user_id: "c4f94f76-0e91-48b4-9654-6b6b7bde7587",
            day_of_week: "Thursday",
            start_time: "8:22",
            end_time: "8:26",
            is_working: true,
            created_at: "2026-11-09T11:48:26.736Z",
            updated_at: "2026-11-09T11:48:26.736Z",
          },
          {
            id: "083ed7b7-f76c-4d45-95e6-c9b69485a641",
            clinic_id: "d4d335d9-c0af-4f1a-8d5c-0032bc3d13d7",
            user_id: "c4f94f76-0e91-48b4-9654-6b6b7bde7587",
            day_of_week: "Friday",
            start_time: "4:20",
            end_time: "0:36",
            is_working: true,
            created_at: "2026-11-09T11:48:26.736Z",
            updated_at: "2026-11-09T11:48:26.736Z",
          },
          {
            id: "c6ad7556-ee31-4084-beb5-a7af4555f5c1",
            clinic_id: "d4d335d9-c0af-4f1a-8d5c-0032bc3d13d7",
            user_id: "c4f94f76-0e91-48b4-9654-6b6b7bde7587",
            day_of_week: "Sunday",
            start_time: "8:31",
            end_time: "0:51",
            is_working: true,
            created_at: "2026-11-09T11:48:26.736Z",
            updated_at: "2026-11-09T11:48:26.736Z",
          },
        ],
      },
    },
    {
      user: {
        id: "4ca64f96-26ab-4e4d-a43a-7e3d4264cb6e",
        email: "griffin_rempel@yahoo.com",
        role: "doctor",
        twoFactorEnabled: false,
        createdAt: "2026-11-09T11:48:26.649Z",
        updatedAt: "2026-11-09T11:48:26.649Z",
        WorkingHours: [
          {
            id: "3f43fd51-99d8-4251-b981-a5ee12b3c9bc",
            clinic_id: "d4d335d9-c0af-4f1a-8d5c-0032bc3d13d7",
            user_id: "4ca64f96-26ab-4e4d-a43a-7e3d4264cb6e",
            day_of_week: "Tuesday",
            start_time: "11:38",
            end_time: "7:0",
            is_working: true,
            created_at: "2026-11-09T11:48:26.673Z",
            updated_at: "2026-11-09T11:48:26.673Z",
          },
          {
            id: "eae33488-8b2b-4251-8ec6-94b4d7dea39a",
            clinic_id: "d4d335d9-c0af-4f1a-8d5c-0032bc3d13d7",
            user_id: "4ca64f96-26ab-4e4d-a43a-7e3d4264cb6e",
            day_of_week: "Wednesday",
            start_time: "10:33",
            end_time: "2:58",
            is_working: true,
            created_at: "2026-11-09T11:48:26.673Z",
            updated_at: "2026-11-09T11:48:26.673Z",
          },
          {
            id: "707e6aa3-4d65-4257-be46-117c07ee1506",
            clinic_id: "d4d335d9-c0af-4f1a-8d5c-0032bc3d13d7",
            user_id: "4ca64f96-26ab-4e4d-a43a-7e3d4264cb6e",
            day_of_week: "Wednesday",
            start_time: "1:8",
            end_time: "11:49",
            is_working: false,
            created_at: "2026-11-09T11:48:26.673Z",
            updated_at: "2026-11-09T11:48:26.673Z",
          },
        ],
      },
    },
    {
      user: {
        id: "6b77c040-558a-47af-b324-de9c447bae2b",
        email: "ari_walter73@hotmail.com",
        role: "doctor",
        twoFactorEnabled: false,
        createdAt: "2026-11-09T11:48:26.657Z",
        updatedAt: "2026-11-09T11:48:26.657Z",
        WorkingHours: [
          {
            id: "10fb8469-e1e5-4481-9275-72cad5891e1a",
            clinic_id: "d4d335d9-c0af-4f1a-8d5c-0032bc3d13d7",
            user_id: "6b77c040-558a-47af-b324-de9c447bae2b",
            day_of_week: "Wednesday",
            start_time: "5:30",
            end_time: "6:13",
            is_working: true,
            created_at: "2026-11-09T11:48:26.663Z",
            updated_at: "2026-11-09T11:48:26.663Z",
          },
          {
            id: "730d471a-ec9c-4d06-b547-2f645ce59ab3",
            clinic_id: "d4d335d9-c0af-4f1a-8d5c-0032bc3d13d7",
            user_id: "6b77c040-558a-47af-b324-de9c447bae2b",
            day_of_week: "Thursday",
            start_time: "4:25",
            end_time: "2:25",
            is_working: true,
            created_at: "2026-11-09T11:48:26.663Z",
            updated_at: "2026-11-09T11:48:26.663Z",
          },
          {
            id: "7d4aaf45-caf3-4807-abfc-1d8a2c9f9c37",
            clinic_id: "d4d335d9-c0af-4f1a-8d5c-0032bc3d13d7",
            user_id: "6b77c040-558a-47af-b324-de9c447bae2b",
            day_of_week: "Friday",
            start_time: "4:19",
            end_time: "10:57",
            is_working: false,
            created_at: "2026-11-09T11:48:26.663Z",
            updated_at: "2026-11-09T11:48:26.663Z",
          },
        ],
      },
    },
  ];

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
                    {workingHoursClinic && (
                      <TableRow>
                        <TableCell>
                          {workingHoursClinic?.clinic_id ?? "Clinic Name"}
                        </TableCell>

                        {DAYS.map((day) => {
                          const slotOfDay = workingHoursClinic.find(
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

                    {members &&
                      members.map((ele, index) => {
                        return (
                          <TableRow key={index}>
                            <TableCell>{ele.user.id && "user Name"}</TableCell>

                            {DAYS.map((day) => {
                              const slotOfDay = ele.user.WorkingHours.find(
                                (ele) => ele.day_of_week === day,
                              );
                              return (
                                <TableCell key={day}>
                                  {slotOfDay ? (
                                    <Badge
                                      variant="default"
                                      className={`capitalize ${ele.user.role === "doctor" ? "bg-blue-300 text-blue-700" : "bg-green-300 text-green-700"} w-full text-center mx-auto`}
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
                      })}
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
                            className="data-[state=checked]:bg-[#1a6cff]"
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
                              className="h-[38px] min-w-0 flex-1 rounded-xl border-slate-200 bg-[#F5F8FF] text-[13px] text-slate-800 transition focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-blue-100"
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
                              className="h-[38px] min-w-0 flex-1 rounded-xl border-slate-200 bg-[#F5F8FF] text-[13px] text-slate-800 transition focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-blue-100"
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
                                      className="data-[state=checked]:bg-[#1a6cff]"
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
                                        className="h-[38px] min-w-0 flex-1 rounded-xl border-slate-200 bg-[#F5F8FF] text-[13px] text-slate-800 transition focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-blue-100"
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
                                        className="h-[38px] min-w-0 flex-1 rounded-xl border-slate-200 bg-[#F5F8FF] text-[13px] text-slate-800 transition focus-visible:border-blue-500 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-blue-100"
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
