import {
  LuBell,
  LuCircleCheckBig,
  LuClock,
  LuHospital,
  LuLayoutDashboard,
  LuLogOut,
  LuSearch,
  LuSettings,
  LuTicketPlus,
  LuTicketsPlane,
  LuUser,
  LuUserPlus,
  LuUsers,
} from "react-icons/lu";
import { Logo } from "../custom-ui/Logo";
import {
  UserRole,
  type ClinicAdminType,
  type DoctorType,
  type PatientType,
  type ReceptionType,
  type SuperUserType,
} from "@/types/UsersTypes";
import { useAuth } from "@/context/useAuth";
import type { User } from "@/types/auth";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import { Link, useLocation } from "react-router-dom";
// import { useState } from "react";

export function AppSidebar() {
  const { pathname } = useLocation();
  //   const [unreadCount, setUnreadCount] = useState(0);

  const unreadCount = 0;

  const {
    user,
    profile,
    logout,
  }: {
    user: User | null;
    profile:
      | DoctorType
      | ClinicAdminType
      | ReceptionType
      | PatientType
      | SuperUserType
      | null;
    logout: () => Promise<void>;
  } = useAuth();

  const links =
    user?.role === UserRole.RECEPTION_EMPLOYEE
      ? [
          {
            name: "Overview",
            href: "/dashboard/",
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
              href: "/dashboard/clinic-admin/",
              icon: <LuLayoutDashboard />,
            },
            {
              name: "clinic",
              href: "/dashboard/clinic-admin/clinic",
              icon: <LuHospital />,
            },
            {
              name: "staff",
              href: "/dashboard/clinic-admin/staff",
              icon: <LuUsers />,
            },
            {
              name: "working hours",
              href: "/dashboard/clinic-admin/working-hours",
              icon: <LuClock />,
            },
            {
              name: "setting",
              href: "/dashboard/clinic-admin/setting",
              icon: <LuSettings />,
            },
          ]
        : user?.role === UserRole.PATIENT
          ? [
              {
                name: "Find a doctor",
                href: "/dashboard/patient/search",
                icon: <LuSearch />,
              },
              {
                name: "My appointments",
                href: "/dashboard/patient/appointments",
                icon: <LuTicketsPlane />,
              },
              {
                name: "Settings",
                href: "/dashboard/patient/settings",
                icon: <LuSettings />,
              }
            ]
          : user?.role === UserRole.SUPER_ADMIN
            ? []
            : user?.role === UserRole.DOCTOR
              ? []
              : [];

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <span className="text-sm font-medium text-slate-500 uppercase">
              {user?.role.toString().replace("_", " ")}
            </span>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarMenu>
            {links.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <SidebarMenuItem key={link.href}>
                  <Link to={link.href} className="w-full">
                    <SidebarMenuButton
                      className={`${isActive ? "bg-blue-100 text-slate-900" : "cursor-pointer hover:bg-blue-100 hover:text-slate-900"}`}
                    >
                      {link.icon}
                      <span>{link.name}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link to="/dashboard/notifications">
              <SidebarMenuButton tooltip="Notifications">
                <LuBell />
                <span>Notifications</span>
              </SidebarMenuButton>
            </Link>
            {unreadCount > 0 && (
              <SidebarMenuBadge>{unreadCount}</SidebarMenuBadge>
            )}
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={logout}
              className="text-red-600 hover:bg-red-100 hover:text-red-700 cursor-pointer"
            >
              <LuLogOut />
              <span>Log out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <div className="flex items-center gap-2 border-t px-2 pt-3">
          {profile?.photo_url ? (
            <img
              src={`http://localhost:3000${profile.photo_url}`}
              alt="profile picture"
              className="size-8 shrink-0 rounded-full object-cover"
            />
          ) : (
            <div className="shrink-0 rounded-full bg-blue-100 p-2 text-lg text-[#1a6cfe]">
              <LuUser />
            </div>
          )}
          {profile && (
            <p className="truncate text-xs font-bold capitalize text-gray-800">
              {profile.first_name} {profile.last_name}
            </p>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
