import type { CSSProperties, ReactNode } from "react";
import {
  LuCalendarCheck,
  LuCircleCheckBig,
  LuClock,
  LuHospital,
  LuLayoutDashboard,
  LuMessageCircle,
  LuSearch,
  LuTicketPlus,
  LuTicketsPlane,
  LuUser,
  LuUserPlus,
  LuUsers,
} from "react-icons/lu";
import { Link, useLocation } from "react-router-dom";
import { LogoDashboard } from "../custom-ui/Logo";
import { UserRole } from "@/types/UsersTypes";
import { useAuth } from "@/context/useAuth";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { ModalLogOut } from "../custom-ui/LogOut";

interface NavLink {
  name: string;
  href: string;
  icon: ReactNode;
  end?: boolean;
}

const NAV_BY_ROLE: Record<string, NavLink[]> = {
  [UserRole.RECEPTION_EMPLOYEE]: [
    {
      name: "Overview",
      href: "/dashboard/reception",
      icon: <LuLayoutDashboard />,
      end: true,
    },
    {
      name: "Registration",
      href: "/dashboard/reception/registration",
      icon: <LuUserPlus />,
    },
    {
      name: "Online bookings",
      href: "/dashboard/reception/online-bookings",
      icon: <LuTicketPlus />,
    },
    {
      name: "Queue monitoring",
      href: "/dashboard/reception/queue-monitoring",
      icon: <LuTicketsPlane />,
    },
    {
      name: "Clinic status",
      href: "/dashboard/reception/clinic-status",
      icon: <LuCircleCheckBig />,
    },
    {
      name: "Chat",
      href: "/dashboard/reception/chat",
      icon: <LuMessageCircle />,
    },
    { name: "Profile", href: "/dashboard/reception/profile", icon: <LuUser /> },
  ],
  [UserRole.CLINIC_ADMIN]: [
    {
      name: "Overview",
      href: "/dashboard/clinic-admin",
      icon: <LuLayoutDashboard />,
      end: true,
    },
    {
      name: "Clinic",
      href: "/dashboard/clinic-admin/clinic",
      icon: <LuHospital />,
    },
    { name: "Staff", href: "/dashboard/clinic-admin/staff", icon: <LuUsers /> },
    {
      name: "Working hours",
      href: "/dashboard/clinic-admin/working-hours",
      icon: <LuClock />,
    },
    {
      name: "Chat",
      href: "/dashboard/clinic-admin/chat",
      icon: <LuMessageCircle />,
    },
    {
      name: "Profile",
      href: "/dashboard/clinic-admin/profile",
      icon: <LuUser />,
    },
  ],
  [UserRole.PATIENT]: [
    {
      name: "Find a doctor",
      href: "/dashboard/patient/search",
      icon: <LuSearch />,
    },
    {
      name: "My appointments",
      href: "/dashboard/patient/appointments",
      icon: <LuCalendarCheck />,
    },
    {
      name: "Chat",
      href: "/dashboard/patient/chat",
      icon: <LuMessageCircle />,
    },
    { name: "Profile", href: "/dashboard/patient/profile", icon: <LuUser /> },
  ],
  [UserRole.SUPER_ADMIN]: [
    {
      name: "Overview",
      href: "/dashboard/super-user",
      icon: <LuLayoutDashboard />,
      end: true,
    },
    { name: "Admins", href: "/dashboard/super-user/admins", icon: <LuUsers /> },
    {
      name: "Clinics",
      href: "/dashboard/super-user/clinics",
      icon: <LuHospital />,
    },
    {
      name: "Chat",
      href: "/dashboard/super-user/chat",
      icon: <LuMessageCircle />,
    },
    {
      name: "Profile",
      href: "/dashboard/super-user/profile",
      icon: <LuUser />,
    },
  ],
  [UserRole.DOCTOR]: [
    {
      name: "Overview",
      href: "/dashboard/doctor",
      icon: <LuLayoutDashboard />,
      end: true,
    },
    {
      name: "Appointments",
      href: "/dashboard/doctor/appointments",
      icon: <LuCalendarCheck />,
    },
    { name: "Patients", href: "/dashboard/doctor/patients", icon: <LuUsers /> },
    { name: "Chat", href: "/dashboard/doctor/chat", icon: <LuMessageCircle /> },
    { name: "Profile", href: "/dashboard/doctor/profile", icon: <LuUser /> },
  ],
};

const LINK_BASE =
  "h-11 cursor-pointer rounded-xl text-[14px] hover:bg-[#eaf2ff] hover:text-[#0f55d6]";
const LINK_NORMAL = "font-medium text-[#3b4766]";
const LINK_ACTIVE =
  "bg-[#dbe8ff] font-bold text-[#0f55d6] shadow-[inset_4px_0_0_#1a6cff]";

export function AppSidebar() {
  const { pathname } = useLocation();
  const { user, profile, logout } = useAuth();

  const links = user ? (NAV_BY_ROLE[user.role] ?? []) : [];
  const roleLabel = user ? String(user.role).replace(/_/g, " ") : "";
  const fullName = profile ? `${profile.first_name} ${profile.last_name}` : "";

  const isActive = (link: NavLink) =>
    link.end ? pathname === link.href : pathname.startsWith(link.href);

  return (
    <Sidebar
      collapsible="icon"
      style={
        {
          "--sidebar": "#ffffff",
          "--sidebar-foreground": "#3b4766",
          "--sidebar-border": "#e8eef9",
        } as CSSProperties
      }
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <LogoDashboard />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* ########################3 links  */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-bold uppercase tracking-widest text-[#5b6783]">
            {roleLabel}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {links.map((link) => (
                <SidebarMenuItem key={link.href}>
                  <SidebarMenuButton
                    tooltip={link.name}
                    className={`${LINK_BASE} ${isActive(link) ? LINK_ACTIVE : LINK_NORMAL}`}
                    render={<Link to={link.href} />}
                  >
                    {link.icon}
                    <span>{link.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <ModalLogOut logout={logout} />

        <div className="mt-1 flex items-center gap-3 rounded-2xl border border-[#e8eef9] bg-[#f9fbff] p-2.5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:p-0">
          <Avatar className="size-9 shrink-0">
            {profile?.photo_url && (
              <AvatarImage
                src={profile.photo_url}
                alt={`${fullName} profile picture`}
              />
            )}
            <AvatarFallback className="bg-[#dbe8ff] text-sm font-extrabold text-[#1a56c4]">
              {profile?.first_name?.[0]?.toUpperCase()}
              {profile?.last_name?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>

          {profile && (
            <div className="min-w-0 group-data-[collapsible=icon]:hidden">
              <p className="truncate text-sm font-extrabold capitalize text-[#0b1437]">
                {fullName}
              </p>
              <p className="truncate text-xs capitalize text-[#5b6783]">
                {roleLabel.toLowerCase()}
              </p>
            </div>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
