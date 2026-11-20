import {
  LuCircleCheckBig,
  LuClock,
  LuHospital,
  LuLayoutDashboard,
  LuMessageCircle,
  LuSearch,
  LuSettings,
  LuTicketPlus,
  LuTicketsPlane,
  LuUserPlus,
  LuUsers,
} from "react-icons/lu";
import { LogoDashboard } from "../custom-ui/Logo";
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
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import { Link, useLocation } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Hospital, LayoutGridCircles, Users } from "lucide-react";

export function AppSidebar({ ...props }) {
  const { pathname } = useLocation();
  //   const [unreadCount, setUnreadCount] = useState(0);


  const {
    user,
    profile,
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
          {
            name: "chat",
            href: "/dashboard/super-user/chat",
            icon: <LuMessageCircle />,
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
            {
              name: "chat",
              href: "/dashboard/clinic-admin/chat",
              icon: <LuMessageCircle />,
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
              },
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
                {
                  name: "chat",
                  href: "/dashboard/super-user/chat",
                  icon: <LuMessageCircle />,
                },
              ]
            : user?.role === UserRole.DOCTOR
              ? []
              : [];

  return (
    <Sidebar {...props} collapsible="icon" className="bg-white">
      <SidebarHeader className="bg-white">
        <SidebarMenu>
          <SidebarMenuItem>
            <LogoDashboard />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="bg-white">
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
                  render={<Link to={link.href} />}
                  //   isActive={isActive}
                  className={`relative cursor-pointer rounded-lg font-medium text-slate-600 transition-colors 
                    before:absolute before:left-0 before:top-1/2 before:h-5 before:w-1
                    before:-translate-y-1/2 before:rounded-r-full before:bg-[#1a6cfe]
                    before:opacity-0 before:transition-opacity
                    ${isActive ? "bg-blue-50 text-[#1a6cfe] hover:bg-blue-100 font-semibold before:opacity-100" : "hover:bg-blue-100 hover:text-slate-900"}
                    `}
                >
                  {link.icon}
                  <span>{link.name}</span>
                </SidebarMenuButton>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="bg-white">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex justify-start items-center gap-2">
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
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
