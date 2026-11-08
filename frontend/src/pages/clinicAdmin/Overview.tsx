import api from "@/APIs/api";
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

type CardPropes = {
  title: string;
  subtitle: string;
  number: number;
  Icon: IconType;
  primary: boolean;
  idx: number;
};

const Card = ({
  title,
  subtitle,
  number,
  Icon,
  primary = false,
  idx,
}: CardPropes) => {
  return (
    <div
      key={idx}
      className={`w-full py-5 px-3 rounded-2xl shadow-sm ${primary ? "bg-[#1a6cfe] text-white" : "bg-white text-slate-600"} flex-col items-start justify-between gap-5`}
    >
      <div className={`flex items-start justify-between gap-5`}>
        <p className="font-bold text-lg">{title}</p>
        <div className="bg-blue-100 text-[#1a6cfe] p-2 rounded-2xl">
          {<Icon />}
        </div>
      </div>
      <h2 className="font-extrabold text-4xl">{number}</h2>
      <p className="text-sm">{subtitle}</p>
    </div>
  );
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

  schedule.forEach((slot) => {
    byDay[slot.day_of_week].push(slot);
  });

  useEffect(() => {
    const getSchedule = async () => {
      if (!profile || profile.user.role !== UserRole.CLINIC_ADMIN) {
        return;
      }

      const clinicId = profile.clinic?.id;
      if (!clinicId) {
        console.error("Clinic ID not found in profile");
        toast.info("You don't have a clinic yet, please create one.");
        return;
      }

      try {
        const resClinic = await api
          .get(`clinic/${clinicId}`)
          .then((res) => res.data);
        setClinic(resClinic);
        console.log("Fetched clinic:", resClinic.data);

        const resClinicHour = await api
          .get(`working-hours/clinic/byClinic/${clinicId}`)
          .then((res) => {
            return res.data;
          });
        setSchedule(resClinicHour.data);

        console.log("Fetched schedule:", resClinicHour.data);
      } catch (error) {
        console.error("Error fetching schedule:", error);
      }
    };

    getSchedule();
  }, [profile]);

  return (
    <>
      <div className="p-3 sm:p-5 flex flex-col justify-between items-center gap-10">
        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:flex-row lg:items-center">
          <div className="flex min-w-0 flex-col items-start justify-start gap-1.5 sm:gap-2">
            <h1 className="text-3xl font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Clinic <span className="text-[#1a6cfe]">Overview</span>
            </h1>
            <p className="w-full text-sm text-slate-500 sm:text-base">
              Set when the clinic is open and when each employee works. Patients
              can only book inside these hours.
            </p>
          </div>
        </div>

        <div className="w-full flex flex-col md:flex-row items-start justify-between gap-5">
          {Staffoverview.map((ele, key) => {
            return (
              <Card
                key={key}
                title={ele.title}
                subtitle={ele.subtitle}
                number={ele.number}
                Icon={ele.Icon}
                primary={ele.primary}
                idx={key}
              />
            );
          })}
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start gap-10">
        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="w-full flex  items-center justify-between">
            <div className="flex flex-col items-start gap-0.5">
              <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
                Working <span className="text-[#1a6cfe]">hours</span>
              </h2>
              <p className="mt-1 text-sm text-slate-500">Clinic schedule</p>
            </div>
            <Link
              to="working-hours"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              View all schedule
            </Link>
          </div>

          <div className="w-full">
            <ul className="">
              {DAYS_ORDER.map((day: string) => {
                const slots = byDay[day] || [];
                const isToday = day === todayName;

                return (
                  <li
                    key={day}
                    className={`flex items-center justify-between px-6 py-3 border-b ${
                      isToday
                        ? "bg-blue-50 border-l-4 border-blue-600"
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
                        <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full">
                          Today
                        </span>
                      )}
                    </div>

                    <div className="text-sm text-gray-600 text-right">
                      {slots.length === 0 ? (
                        <span className="text-red-500 font-medium">Closed</span>
                      ) : (
                        slots.map((slot: WorkingHourClinic) =>
                          slot.is_working === true ? (
                            <p key={slot.id}>
                              {slot.start_time} – {slot.end_time}
                            </p>
                          ) : (
                            <span
                              key={slot.id}
                              className="text-red-500 font-medium"
                            >
                              Closed
                            </span>
                          ),
                        )
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="w-full flex  items-center justify-between">
            <div className="flex flex-col items-start gap-0.5">
              <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
                staff <span className="text-[#1a6cfe]">today</span>
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Live status of each staff member.
              </p>
            </div>
            <Link
              to="working-hours"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              All staff
            </Link>
          </div>

          <div className="w-full">
            <ul className="">
              {clinic &&
                clinic.doctors?.length !== 0 &&
                clinic.doctors?.map((doctor: DoctorType, index: number) => {
                  return (
                    <li
                      key={index}
                      className={`flex items-center justify-between px-6 py-3 border-bborder-gray-100`}
                    >
                      <div className="flex items-center gap-2">
                        <img
                          src={doctor.photo_url}
                          alt={`${doctor.first_name} ${doctor.last_name}`}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <span className={`font-medium text-gray-700`}>
                          {doctor.first_name} {doctor.last_name}
                        </span>
                        <span className="text-sm text-gray-500">
                          {doctor.specialty?.name}
                        </span>
                      </div>
                    </li>
                  );
                })}
              {clinic &&
                clinic.receptions?.length !== 0 &&
                clinic.receptions?.map(
                  (reception: ReceptionType, index: number) => {
                    return (
                      <li
                        key={index}
                        className={`flex items-center justify-between px-6 py-3 border-bborder-gray-100`}
                      >
                        <div className="flex items-center gap-2">
                          <img
                            src={reception.photo_url}
                            alt={`${reception.first_name} ${reception.last_name}`}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <span className={`font-medium text-gray-700`}>
                            {reception.first_name} {reception.last_name}
                          </span>
                        </div>
                      </li>
                    );
                  },
                )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
