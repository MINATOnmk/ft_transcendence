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
  SidebarTrigger,
} from "../ui/sidebar";
import { Link, useLocation } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Hospital, LayoutGridCircles, Users } from "lucide-react";
import Profile from "@/pages/super-user/Profile";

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
            ? [
              {
                name: "Overview",
                href: "/dashboard/super-user/",
                icon: <LayoutGridCircles />,
              },
              {
                name: "Admins",
                href: "/dashboard/super-user/admins",
                icon: <Users />,
              },
              {
                name: "Clinics",
                href: "/dashboard/super-user/clinics",
                icon: <Hospital />,
              },
              {
                name: "Profile",
                href: "/dashboard/super-user/profile",
                icon: <Users />,
              },
            ]
            : user?.role === UserRole.DOCTOR
              ? []
              : [];

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center justify-between gap-2">
            <div className="overflow-hidden group-data-[collapsible=icon]:hidden">
              <Logo />
            </div>
            <SidebarTrigger className="cursor-pointer" />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <span className="text-sm font-medium text-slate-500 uppercase text-nowrap group-data-[collapsible=icon]:invisible">
              {user?.role.toString().replace("_", " ")}
            </span>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarMenu>
            {links.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname === link.href;

              return (
                <SidebarMenuButton
                  key={link.name}
                  tooltip={link.name}
                  //   isActive={isActive}
                  render={<Link to={link.href} />}
                  className={`${isActive ? "bg-blue-200 text-slate-900" : "cursor-pointer hover:bg-blue-100 hover:text-slate-900"}`}
                >
                  {link.icon}
                  <span>{link.name}</span>
                </SidebarMenuButton>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link to="/dashboard/notifications">
              <SidebarMenuButton
                tooltip="Notifications"
                className="cursor-pointer hover:bg-blue-100 hover:text-slate-900"
              >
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
          <Avatar>
            <AvatarImage
              src={`http://localhost:3000${profile?.photo_url}`}
              alt="profile picture"
            />
            <AvatarFallback>
              {profile?.first_name?.[0]?.toUpperCase()}
              {profile?.last_name?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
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
