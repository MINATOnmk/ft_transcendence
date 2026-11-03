import {
  LuBell,
  LuCircleCheckBig,
  LuClock,
  LuHospital,
  LuLayoutDashboard,
  LuLogOut,
  LuPanelLeft,
  LuSettings,
  LuTicketPlus,
  LuTicketsPlane,
  LuUser,
  LuUserPlus,
  LuUsers,
} from "react-icons/lu";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Logo } from "../UI/Logo";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/useAuth";
import api from "@/APIs/api.js";
import { type User } from "@/types/auth.js";
import {
  UserRole,
  type ClinicAdminType,
  type DoctorType,
  type PatientType,
  type ReceptionType,
  type SuperUserType,
} from "@/types/UsersTypes.js";

// Map each role to its endpoint. Only CLINIC_ADMIN is confirmed from your code;
// the others are guesses, so adjust them to your real backend routes.
const USER_ENDPOINTS: Partial<Record<UserRole, string>> = {
  [UserRole.CLINIC_ADMIN]: "/clinic-admin/user",
  [UserRole.RECEPTION_EMPLOYEE]: "/reception/user",
  [UserRole.DOCTOR]: "/doctor/user",
  [UserRole.PATIENT]: "/patient/user",
  [UserRole.SUPER_ADMIN]: "/super-admin/user",
};

const getUserInfo = async (user: User | null) => {
  if (!user) return null;

  const id = user.id ?? user.userId;
  if (!id) return null;

  const endpoint = USER_ENDPOINTS[user.role];
  if (!endpoint) return null;

  try {
    const res = await api.get(`${endpoint}/${id}`);
    return res.data?.data ?? res.data;
  } catch (err) {
    console.error("Failed to load user info:", err);
    return null;
  }
};

export default function DashboardLayout() {
  const [isSideActive, setisSideActive] = useState(true);
  const { pathname } = useLocation();
  const splitLink = pathname.split("/").filter(Boolean);

  const { user }: { user: User | null } = useAuth();

  const [userInfo, setUserInfo] = useState<
    | DoctorType
    | ClinicAdminType
    | ReceptionType
    | PatientType
    | SuperUserType
    | null
  >(null);

  useEffect(() => {
    let cancelled = false;

    getUserInfo(user).then((res) => {
      if (!cancelled) setUserInfo(res);
    });

    return () => {
      cancelled = true;
    };
  }, [user]);

  const links =
    user?.role === UserRole.RECEPTION_EMPLOYEE
      ? [
          {
            name: "Overview",
            href: "/Dashboard/",
            icon: <LuLayoutDashboard />,
          },
          { name: "Registration", href: "registration", icon: <LuUserPlus /> },
          {
            name: "Online bookings",
            href: "online-bookings",
            icon: <LuTicketPlus />,
          },
          {
            name: "Queue monitoring",
            href: "queue-monitoring",
            icon: <LuTicketsPlane />,
          },
          {
            name: "Clinic status",
            href: "clinic-status",
            icon: <LuCircleCheckBig />,
          },
        ]
      : user?.role === UserRole.CLINIC_ADMIN
        ? [
            {
              name: "Overview",
              href: "/Dashboard/clinic-admin/",
              icon: <LuLayoutDashboard />,
            },
            {
              name: "clinic",
              href: "/Dashboard/clinic-admin/clinic",
              icon: <LuHospital />,
            },
            {
              name: "staff",
              href: "/Dashboard/clinic-admin/staff",
              icon: <LuUsers />,
            },
            {
              name: "working hours",
              href: "/Dashboard/clinic-admin/working-hours",
              icon: <LuClock />,
            },
            {
              name: "setting",
              href: "/Dashboard/clinic-admin/setting",
              icon: <LuSettings />,
            },
          ]
        : user?.role === UserRole.PATIENT
          ? []
          : user?.role === UserRole.SUPER_ADMIN
            ? []
            : user?.role === UserRole.DOCTOR
              ? []
              : [];

  return (
    <>
      <div className="flex h-dvh overflow-hidden">
        <aside
          className={`${isSideActive === true ? "w-64 shadow-xl lg:shadow-none" : "w-15"} fixed inset-y-0 left-0 z-40 flex h-full shrink-0 flex-col overflow-hidden bg-slate-100 transition-all duration-300 lg:static`}
        >
          <div
            className={`${isSideActive ? "px-6" : "px-4"} flex items-center justify-between gap-1 py-2 transition-all duration-300`}
          >
            <div
              className="shrink-0 cursor-pointer text-slate-600 transition-colors hover:text-[#1a6cfe]"
              onClick={() => setisSideActive(!isSideActive)}
            >
              <LuPanelLeft size={24} />
            </div>
            <div className={`${isSideActive ? "" : "invisible"}`}>
              <Logo />
            </div>
          </div>

          <h6
            className={`${isSideActive ? "" : "invisible"} px-6 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-500`}
          >
            {user?.role.replace("_", " ")}
          </h6>
          <nav className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="flex flex-col gap-1 heading-poppins">
              {links.map((ele) => (
                <li key={ele.name}>
                  <Link
                    to={ele.href}
                    className={`${isSideActive ? "px-3" : "justify-center px-0"} flex items-center gap-3 rounded-lg py-2 text-sm font-medium transition-colors hover:bg-blue-100 hover:text-[#1a6cfe] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${pathname === ele.href ? "bg-blue-100 text-[#1a6cfe]" : "text-slate-600"} `}
                    // onClick={() => setLinkActive(ele.href)}
                  >
                    <span className="shrink-0 text-lg">{ele.icon}</span>
                    <span
                      className={`${isSideActive ? "" : "hidden"} truncate`}
                    >
                      {ele.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {userInfo && (
            <div className="flex min-w-0 items-center gap-3  px-3 py-4">
              {userInfo.photo_url ? (
                <img
                  src={userInfo.photo_url}
                  alt="profile picture"
                  className="shrink-0 rounded-full w-8 h-8"
                />
              ) : (
                <div className="shrink-0 rounded-full bg-blue-100 p-2 text-lg text-[#1a6cfe]">
                  <LuUser />
                </div>
              )}
              <p className="truncate text-xs font-bold capitalize text-gray-800">
                {userInfo.first_name} {userInfo.last_name}
              </p>
            </div>
          )}
        </aside>

        <div className="flex min-w-0 flex-1 flex-col pl-15 lg:pl-0 bg-slate-100">
          <nav className="flex h-16 shrink-0 items-center justify-between gap-3 bg-slate-100 px-4 sm:px-6">
            <div
              className={`flex min-w-0 items-center gap-3 invisible md:visible`}
            >
              {splitLink.map((ele, idx, arr) => {
                return (
                  <div
                    key={idx}
                    className="flex justify-between items-center gap-1 text-stone-600"
                  >
                    <p
                      className={`${arr.length - 1 === idx ? "font-extrabold" : "font-semibold"} capitalize`}
                    >
                      {ele.replace("-", " ")}
                    </p>
                    <p className={`${arr.length - 1 === idx && "hidden"}`}>
                      &gt;
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                aria-label="Notifications"
                className="cursor-pointer rounded-full bg-blue-100 p-2 text-lg text-[#1a6cfe] transition-colors hover:bg-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <LuBell />
              </button>

              <button
                type="button"
                aria-label="Log out"
                // onClick={handleLogout}
                className="cursor-pointer rounded-full bg-red-100 p-2 text-lg text-red-600 transition-colors hover:bg-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              >
                <LuLogOut />
              </button>
            </div>
          </nav>

          <main className="min-w-0 flex-1 overflow-y-auto p-1">
            {/* <div className="p-3 sm:p-5 w-full h-full rounded-2xl bg-white"> */}
            <Outlet />
            {/* </div> */}
          </main>
        </div>
      </div>
    </>
  );
}
