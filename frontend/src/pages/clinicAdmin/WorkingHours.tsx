import { Switch } from "@/components/ui/switch";
import { TimeInput } from "../../components/UI/TimeInput";
import { useState } from "react";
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
  const { profile } = useAuth();
  const [checked, setChecked] = useState(true);

  const [clinicWeek, setClinicWeek] = useState<DayHours[]>([
    { day: "Monday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Tuesday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Wednesday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Thursday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Friday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Saturday", startTime: "09:00", endTime: "13:00", isActive: false },
    { day: "Sunday", startTime: "09:00", endTime: "13:00", isActive: false },
  ]);

  const updateDay = (idx: number, changes: Partial<DayHours>) =>
    setClinicWeek((prev) =>
      prev.map((d, i) => (i === idx ? { ...d, ...changes } : d)),
    );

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
                                  className="capitalize bg-slate-300 text-slate-700"
                                >
                                  {slotOfDay.start_time} - {slotOfDay.end_time}
                                </Badge>
                              ) : (
                                <Badge variant="outline">Day OFF</Badge>
                              )}
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    )}

                    {members &&
                      members.map((ele) => {
                        return (
                          <TableRow>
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
                                      className={`capitalize ${ele.user.role === "doctor" ? "bg-blue-300 text-blue-700" : "bg-green-300 text-green-700"}`}
                                    >
                                      {slotOfDay.start_time} -{" "}
                                      {slotOfDay.end_time}
                                    </Badge>
                                  ) : (
                                    <Badge variant="outline">Day OFF</Badge>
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
                  Employee <span className="text-[#1a6cfe]">schedules</span>
                </CardTitle>
                <CardDescription className="mt-1 text-sm text-slate-500">
                  Pick an employee to set their weekly hours and time off.
                  Doctors' hours decide which slots patients can book.
                </CardDescription>
              </CardHeader>

              <CardContent className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"></CardContent>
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
              <CardContent>
                {clinicWeek.map((ele, idx) => {
                  return (
                    <div
                      className={`
                        flex flex-wrap items-center gap-3 rounded-2xl border px-4 py-3 transition-colors sm:gap-4",
                        value.is_working
                          ? "border-green-200 bg-green-50"
                          : "border-slate-200 bg-slate-50",
                      `}
                    >
                      <Switch
                        id={idx.toString()}
                        checked={checked}
                        onCheckedChange={(checked) => setChecked(checked)}
                        className="data-[state=checked]:bg-[#1a6cff]"
                      />

                      <Label
                        htmlFor={idx.toString()}
                        className="w-24 cursor-pointer text-sm font-bold text-slate-900"
                      >
                        {ele.day}
                      </Label>

                      <div className="flex justify-between items-center gap-2">
                        <Input
                          type="time"
                          aria-label={`${ele.day} start time`}
                          value={ele.startTime}
                          disabled={!ele.isActive}
                          // onChange={}
                          // className="h-10 min-w-32 flex-1 rounded-xl border-green-200 bg-white text-sm text-slate-900 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
                        />

                        <span className="text-sm text-slate-500">to</span>

                        <Input
                          type="time"
                          aria-label={`${ele.day} end time`}
                          value={ele.endTime}
                          disabled={!ele.isActive}
                          // onChange={}
                          // className="h-10 min-w-32 flex-1 rounded-xl border-green-200 bg-white text-sm text-slate-900 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
                        />
                      </div>
                    </div>
                  );
                })}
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
