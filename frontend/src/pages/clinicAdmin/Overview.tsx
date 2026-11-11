import api from "@/APIs/api";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/context/useAuth";
import {
  UserRole,
  type ClinicAdminType,
  type ClinicType,
  type DoctorType,
  type PatientType,
  type ReceptionType,
  type SuperUserType,
  type weekDays,
  type WorkingHourClinic,
} from "@/types/UsersTypes";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import { LuBookUser, LuConciergeBell, LuUsers } from "react-icons/lu";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const DAYS_ORDER = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

type CardList = {
  title: string;
  subtitle: string;
  number: number;
  Icon: IconType;
  primary: boolean;
};

export default function OverviewClinicAdmin() {
  const [schedule, setSchedule] = useState<WorkingHourClinic[]>([]);
  const [clinic, setClinic] = useState<ClinicType | null>(null);
  const {
    profile,
  }: {
    profile:
      | DoctorType
      | ClinicAdminType
      | ReceptionType
      | PatientType
      | SuperUserType
      | null;
  } = useAuth();

  const [doctors, setDoctors] = useState<DoctorType[]>([]);
  const [receptions, setReceptions] = useState<ReceptionType[]>([]);

  const Staffoverview: CardList[] = [
    {
      title: "Appointments today",
      subtitle: "14 seen, 40 stell to come.",
      number: 54,
      Icon: LuBookUser,
      primary: true,
    },
    {
      title: "Stuff on duty",
      subtitle: `${doctors.length} Doctor, ${receptions.length} Reception`,
      number: doctors.length + receptions.length,
      Icon: LuUsers,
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

  const todayName = new Date().toLocaleDateString("en-US", { weekday: "long" });

  // by day: { Monday: [slot1, slot2], ... }
  const byDay: Record<weekDays, WorkingHourClinic[]> = {} as Record<
    weekDays,
    WorkingHourClinic[]
  >;

//   schedule.forEach((slot) => {
//     byDay[slot.day_of_week].push(slot);
//   });

  useEffect(() => {
    const getClinicAndSchedule = async () => {
      if (!profile || profile.user.role !== UserRole.CLINIC_ADMIN) {
        return;
      }

      const clinicId = "clinic" in profile ? profile.clinic?.id : null;
      if (!clinicId) {
        console.error("Clinic ID not found in profile");
        toast.info("You don't have a clinic yet, please create one.");
        return;
      }

      try {
        const resClinic = await api
          .get(`clinic/${clinicId}`)
          .then((res) => res.data);
        setClinic(resClinic.data);
        setReceptions(resClinic.data.receptions || []);
        setDoctors(resClinic.data.doctors || []);
        setSchedule(resClinic.data.working_hours || []);

        console.log("Fetched clinic:", resClinic.data);
      } catch (error) {
        console.error("Error fetching schedule:", error);
      }
    };

    getClinicAndSchedule();
  }, [profile]);

  return (
    <>
      <div className="p-3 sm:p-5 flex flex-col justify-between items-center gap-10">
        <Card className="w-full rounded-2xl border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-poppins text-3xl font-extrabold capitalize text-slate-900 sm:text-4xl">
              Clinic <span className="text-[#1a6cfe]">Overview</span>
            </CardTitle>
            <CardDescription>
              Set when the clinic is open and when each employee works. Patients
              can only book inside these hours.
            </CardDescription>
          </CardHeader>
        </Card>

        {clinic ? (
          <>
            <div className="w-full flex flex-col md:flex-row items-start justify-between gap-5">
              {Staffoverview.map((ele, key) => {
                return (
                  <Card
                    key={key}
                    className={`w-full ${ele.primary ? "bg-[#1a6cfe] text-white" : "bg-white text-slate-600"} rounded-2xl shadow-sm`}
                  >
                    <CardHeader>
                      <CardTitle
                        className={`flex items-center gap-2 text-sm font-bold capitalize text-slate-900 ${ele.primary ? "text-white" : "text-slate-900"}`}
                      >
                        {ele.Icon && (
                          <ele.Icon
                            className={`${ele.primary ? "text-white" : "text-slate-900"}`}
                          />
                        )}
                        {ele.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <h2 className="text-3xl font-extrabold capitalize">
                        {ele.number}
                      </h2>
                      <p>{ele.subtitle}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            <div className="w-full flex flex-col items-start justify-between gap-10 md:flex-row">
              <Card className="w-full rounded-2xl border-slate-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
                    Working <span className="text-[#1a6cfe]">hours</span>
                  </CardTitle>
                  <CardDescription>Clinic schedule</CardDescription>
                  <CardAction>
                    <Link
                      to="working-hours"
                      className="text-sm font-medium text-blue-600 hover:underline"
                    >
                      View all schedule
                    </Link>
                  </CardAction>
                </CardHeader>

                <CardContent>
                  <ul>
                    {schedule.length !== 0 ? (
                      DAYS_ORDER.map((day: string) => {
                        const slots = byDay[day] || [];
                        const isToday = day === todayName;

                        return (
                          <li
                            key={day}
                            className={`flex items-center justify-between border-b px-6 py-3 ${
                              isToday
                                ? "border-l-4 border-blue-600 bg-blue-50"
                                : "border-gray-100"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-medium ${
                                  isToday ? "text-blue-700" : "text-gray-700"
                                }`}
                              >
                                {day}
                              </span>
                              {isToday && (
                                <Badge className="bg-blue-600 text-xs text-white">
                                  Today
                                </Badge>
                              )}
                            </div>

                            <div className="text-right text-sm text-gray-600">
                              {slots.length === 0 ? (
                                <span className="font-medium text-red-500">
                                  Closed
                                </span>
                              ) : (
                                slots.map((slot: WorkingHourClinic) =>
                                  slot.is_working === true ? (
                                    <p key={slot.id}>
                                      {slot.start_time} – {slot.end_time}
                                    </p>
                                  ) : (
                                    <span
                                      key={slot.id}
                                      className="font-medium text-red-500"
                                    >
                                      Closed
                                    </span>
                                  ),
                                )
                              )}
                            </div>
                          </li>
                        );
                      })
                    ) : (
                      <li className="px-6 py-3 text-sm text-gray-500">
                        No working hours found.
                      </li>
                    )}
                  </ul>
                </CardContent>
              </Card>

              <Card className="w-full rounded-2xl border-slate-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
                    staff <span className="text-[#1a6cfe]">today</span>
                  </CardTitle>
                  <CardDescription>
                    Live status of each staff member.
                  </CardDescription>
                  <CardAction>
                    <Link
                      to="staff"
                      className="text-sm font-medium text-blue-600 hover:underline"
                    >
                      All staff
                    </Link>
                  </CardAction>
                </CardHeader>

                <CardContent>
                  <ul>
                    {[...doctors, ...receptions].length !== 0 ? (
                      [...doctors, ...receptions].map(
                        (ele: DoctorType | ReceptionType, index: number) => (
                          <li
                            key={index}
                            className="flex items-center justify-between border-b border-gray-100 px-6 py-3"
                          >
                            <div className="flex items-center gap-2">
                              <Avatar>
                                <AvatarImage
                                  src={ele.photo_url}
                                  alt={`${ele.first_name} ${ele.last_name}`}
                                />
                                <AvatarFallback>
                                  {ele.first_name?.[0]}
                                  {ele.last_name?.[0]}
                                </AvatarFallback>
                              </Avatar>
                              <span className="font-medium text-gray-700">
                                {ele.first_name} {ele.last_name}
                              </span>
                              {"specialty" in ele && (
                                <span className="text-sm text-gray-500">
                                  {ele.specialty?.name}
                                </span>
                              )}
                            </div>
                          </li>
                        ),
                      )
                    ) : (
                      <li className="px-6 py-3 text-sm text-gray-500">
                        No staff members found.
                      </li>
                    )}
                  </ul>
                </CardContent>
              </Card>
            </div>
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
