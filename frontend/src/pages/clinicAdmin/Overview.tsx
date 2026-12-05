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
  type SpecialtiesType,
  type SuperUserType,
  type weekDays,
  type WorkingHourClinic,
  type WorkingHourEmployee,
} from "@/types/UsersTypes";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import { LuBookUser, LuClock, LuConciergeBell, LuUsers } from "react-icons/lu";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import type { User } from "@/types/auth";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { StateCard } from "@/components/custom-ui/StateCard";
import { DashTitle } from "@/components/custom-ui/DashTitle";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// enum BookingStatus {
//   PENDING = "PENDING",
//   CHECKEDIN = "CHECKED_IN",
//   NOSHOW = "NO_SHOW",
//   CANCELLED = "CANCELLED",
//   COMPLETED = "COMPLETED",
// }

interface BookingHistoryType {
  day: string;
  pendingCount: number;
  completedCount: number;
  noshowCount: number;
  checkedinCount: number;
  cancelledCount: number;
}

interface employeeWithUserAndWorkingHours {
  id: string;
  user_id: string;
  user: User & {
    working_hours_employee: WorkingHourEmployee[];
  };
  working_hours_employee: WorkingHourEmployee[];
  first_name: string;
  last_name: string;
  photo_url: string;
  bio: string;
  phone: string;
  cin: string;
  clinic_id: string;
  specialty_id?: string;
  specialty?: SpecialtiesType;
  clinic?: ClinicType;
  language?: string;
  about?: string;
  education?: string;
  is_active?: boolean;
  created_at: string;
  updated_at: string;
}

type CardList = {
  title: string;
  subtitle: string;
  number: number;
  Icon: IconType;
  primary: boolean;
};

const showSlotToday = (slot: WorkingHourEmployee[] | undefined) => {
  if (!slot || slot.length === 0) {
    return null;
  }

  if (slot[0]) {
    return slot[0];
  } else {
    return null;
  }
};

export default function OverviewClinicAdmin() {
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
  const [clinic, setClinic] = useState<ClinicType | null>(null);
  const [bookingHistory, setBookingHistory] = useState<BookingHistoryType[]>(
    [],
  );
  const [todayBookings, setTodayBookings] =
    useState<BookingHistoryType | null>();

  const [doctors, setDoctors] = useState<employeeWithUserAndWorkingHours[]>([]);
  const [receptions, setReceptions] = useState<
    employeeWithUserAndWorkingHours[]
  >([]);

  const Staffoverview: CardList[] = [
    {
      title: "Appointments today",
      subtitle: `${todayBookings?.pendingCount} pending, ${todayBookings?.completedCount} stell to come.`,
      number: todayBookings
        ? todayBookings.pendingCount +
          todayBookings.completedCount +
          todayBookings.checkedinCount +
          todayBookings.noshowCount +
          todayBookings.cancelledCount
        : 0,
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
  const [clinicWeek, setClinicWeek] = useState<WorkingHourClinic[]>(
    buildClinicWeek([]) || [],
  );

  useEffect(() => {
    const getClinicAndSchedule = async () => {
      if (!profile || profile.user?.role !== UserRole.CLINIC_ADMIN) {
        return;
      }

      const clinicId = "clinic" in profile ? profile.clinic?.id : null;
      if (!clinicId) {
        toast.info("You don't have a clinic yet, please create one.");
        return;
      }

      try {
        const resClinic = await api
          .get(`clinic/${clinicId}`)
          .then((res) => res.data);

        const { working_hours, receptions, doctors, ...rest } = resClinic.data;
        setClinic(rest);
        // setReceptions(receptions || []);
        // setDoctors(doctors || []);
        setClinicWeek(buildClinicWeek(working_hours || []));

        console.log("Fetched clinic:", resClinic.data);
        console.log("Fetched working hours:", working_hours);
      } catch (error) {
        console.error("Error fetching schedule:", error);
      }
    };

    const getOnDutyEmployees = async () => {
      if (!profile || profile.user?.role !== UserRole.CLINIC_ADMIN) {
        return;
      }

      const clinicId = "clinic" in profile ? profile.clinic?.id : null;
      if (!clinicId) {
        // toast.info("You don't have a clinic yet, please create one.");
        return;
      }

      try {
        const [resDoctors, resReceptions] = await Promise.all([
          api.get(`/doctor/on-duty/${clinicId}`).then((res) => res.data),
          api.get(`/reception/on-duty/${clinicId}`).then((res) => res.data),
        ]);

        console.log("Fetched on-duty doctors:", resDoctors.data);
        console.log("Fetched on-duty receptions:", resReceptions.data);

        // const { user, ...doctorProfile } = resDoctors.data;
        // const { working_hours_employee, ...userInfo } = user;

        // const { user, ...receptionProfile } = resReceptions.data;
        // const { working_hours_employee, ...userInfo } = user;

        setDoctors(resDoctors.data);
        setReceptions(resReceptions.data);
      } catch (error) {
        console.error("Error fetching schedule:", error);
      }
    };

    const getBookingClinc = async () => {
      if (!profile || profile.user?.role !== UserRole.CLINIC_ADMIN) {
        return;
      }

      const clinicId = "clinic" in profile ? profile.clinic?.id : null;
      if (!clinicId) {
        // toast.info("You don't have a clinic yet, please create one.");
        return;
      }
      const today = new Date();

      try {
        const resBooking = await api
          .get(`/booking/history/${clinicId}`)
          .then((res) => res.data);

        setBookingHistory(resBooking.data.reverse());
        console.log("Fetched bookings:", resBooking.data);

        const todayBookingsCount = resBooking.data.find(
          (ele: BookingHistoryType) =>
            ele.day === today.toISOString().slice(0, 10),
        );
        setTodayBookings(todayBookingsCount);
        console.log("Fetched today's bookings:", todayBookingsCount);
      } catch (error) {
        console.error("Error fetching bookings:", error);
        console.error(error);
      }
    };

    getClinicAndSchedule();
    getOnDutyEmployees();
    getBookingClinc();
  }, []);

  const chartConfig = {
    pendingCount: { label: "Pending", color: "#f59e0b" }, // amber
    checkedinCount: { label: "Checked in", color: "#1a6cfe" }, // brand blue
    completedCount: { label: "Completed", color: "#22c55e" }, // green
    noshowCount: { label: "No show", color: "#94a3b8" }, // slate
    cancelledCount: { label: "Cancelled", color: "#ef4444" }, // red
  } satisfies ChartConfig;

  return (
    <>
      {/* <div className="flex flex-col justify-between items-center gap-10"> */}
      <DashTitle
        subtitle="Overview"
        title="Clinic Overview"
        Description="Welcome to your clinic dashboard! Here you can monitor your clinic's performance, manage staff, and keep track of appointments. Stay on top of your clinic's operations with ease."
      />

      {clinic ? (
        <div className="-mt-12 px-6 pb-18 md:px-12 flex flex-col justify-between items-center gap-10">
          <div className="w-full flex flex-col md:flex-row items-start justify-between gap-5">
            {Staffoverview.map((ele, key) => {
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
            <CardHeader>
              <CardTitle className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
                Clinic <span className="text-[#1a6cfe]">activity</span>
              </CardTitle>
              <CardDescription>
                Appointments by status, last 7 days
              </CardDescription>
            </CardHeader>

            <CardContent>
              <ChartContainer config={chartConfig} className="h-72 w-full">
                <BarChart
                  accessibilityLayer
                  data={bookingHistory}
                  barGap={3}
                  barCategoryGap="20%"
                >
                  <CartesianGrid vertical={false} />

                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    tickMargin={10}
                    //   tickFormatter={(v) =>
                    //     formatDay(v, { month: "short", day: "numeric" })
                    //   }
                  />

                  <ChartTooltip
                    cursor={true}
                    content={<ChartTooltipContent indicator="dot" />}
                  />

                  <Bar
                    dataKey="pendingCount"
                    fill="var(--color-pendingCount)"
                    radius={4}
                  />
                  <Bar
                    dataKey="checkedinCount"
                    fill="var(--color-checkedinCount)"
                    radius={4}
                  />
                  <Bar
                    dataKey="completedCount"
                    fill="var(--color-completedCount)"
                    radius={4}
                  />
                  <Bar
                    dataKey="noshowCount"
                    fill="var(--color-noshowCount)"
                    radius={4}
                  />
                  <Bar
                    dataKey="cancelledCount"
                    fill="var(--color-cancelledCount)"
                    radius={4}
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <div className="w-full flex flex-col items-start justify-between gap-10 md:flex-row">
            <Card className="w-full globale-card-style">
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
                  {clinicWeek.length !== 0 ? (
                    DAYS.map((day: string) => {
                      const todaySlots = clinicWeek.find(
                        (slot) => slot.day_of_week === day,
                      );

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
                            {todaySlots?.is_working === false ? (
                              <span className="whitespace-nowrap rounded-lg px-2.5 py-2 font-semibold text-xs text-red-600">
                                Closed
                              </span>
                            ) : (
                              <p
                                key={todaySlots?.id}
                                className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 font-semibold text-xs ${isToday ? "bg-(--primary-color) text-blue-50" : "bg-blue-50"}`}
                              >
                                <LuClock
                                  className="hidden shrink-0 sm:block font-extrabold"
                                  aria-hidden="true"
                                />
                                <time dateTime={todaySlots?.start_time}>
                                  {todaySlots?.start_time}
                                </time>
                                <span>–</span>
                                <time dateTime={todaySlots?.end_time}>
                                  {todaySlots?.end_time}
                                </time>
                              </p>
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

            <Card className="w-full globale-card-style">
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
                      (ele: employeeWithUserAndWorkingHours, index: number) => (
                        <li
                          key={index}
                          className="flex items-center justify-between border-b border-gray-100 px-6 py-3"
                        >
                          <div className="flex items-center justify-between w-full">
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
                              <div className="flex flex-col">
                                <span className="font-medium text-gray-700">
                                  {ele.first_name} {ele.last_name}
                                </span>
                                <span className="font-medium text-gray-700">
                                  {ele.user.email}
                                </span>
                              </div>
                            </div>
                            <div className="shrink-0 text-gray-600">
                              <span className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 font-semibold text-xs bg-blue-50">
                                <LuClock
                                  className="hidden shrink-0 sm:block font-extrabold"
                                  aria-hidden="true"
                                />
                                <time
                                  dateTime={
                                    showSlotToday(
                                      ele?.user?.working_hours_employee,
                                    )?.start_time
                                  }
                                >
                                  {
                                    showSlotToday(
                                      ele?.user?.working_hours_employee,
                                    )?.start_time
                                  }
                                </time>
                                <span>–</span>
                                <time
                                  dateTime={
                                    showSlotToday(
                                      ele?.user?.working_hours_employee,
                                    )?.end_time
                                  }
                                >
                                  {
                                    showSlotToday(
                                      ele?.user?.working_hours_employee,
                                    )?.end_time
                                  }
                                </time>
                              </span>
                            </div>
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
        </div>
      ) : (
        <div className="mt-12 w-full flex flex-col items-center justify-center gap-5">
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
