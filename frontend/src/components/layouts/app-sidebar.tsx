import type { CSSProperties, ReactNode } from "react";
import {
  LuCalendarCheck,
  LuCircleCheckBig,
  LuClock,
  LuHospital,
  LuLayoutDashboard,
  LuLogOut,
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
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "../ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

/* ---------- Colors (same as the Patient Workspace design) ----------
   brand        #1a6cff      active background  #dbe8ff   active text  #0f55d6
   hover bg     #eaf2ff      normal text        #3b4766   label        #5b6783
   border       #e8eef9      danger             #c62828   danger hover #fdf0f0
-------------------------------------------------------------------- */

interface NavLink {
  name: string;
  href: string;
  icon: ReactNode;
  end?: boolean;
}

const NAV_BY_ROLE: Partial<Record<UserRole, NavLink[]>> = {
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
      name: "Overview",
      href: "/dashboard/patient",
      icon: <LuLayoutDashboard />,
      end: true,
    },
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
      name: "My queues",
      href: "/dashboard/patient/queues",
      icon: <LuTicketsPlane />,
    },
    {
      name: "Chat",
      href: "/dashboard/patient/chat",
      icon: <LuMessageCircle />,
    },
    // { name: "Overview", href: "/dashboard/patient", icon: <LuLayoutDashboard />, end: true },
    { name: "Find a doctor", href: "/dashboard/patient/search", icon: <LuSearch /> },
    { name: "My appointments", href: "/dashboard/patient/appointments", icon: <LuCalendarCheck /> },
    // { name: "My queues", href: "/dashboard/patient/queues", icon: <LuTicketsPlane /> },
    { name: "Chat", href: "/dashboard/patient/chat", icon: <LuMessageCircle /> },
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

const trimSlash = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

function isLinkActive(pathname: string, link: NavLink) {
  const path = trimSlash(pathname);
  const href = trimSlash(link.href);
  return link.end
    ? path === href
    : path === href || path.startsWith(href + "/");
}

/** Small logo mark. It stays visible when the sidebar is collapsed. */
function LogoMark() {
  return (
    <span className="flex size-9 items-center justify-center rounded-[10px] bg-[#1a6cfe] shadow-sm">
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#fff" />
      </svg>
    </span>
  );
}

export function AppSidebar() {
  const { pathname } = useLocation();
  const { state, toggleSidebar } = useSidebar();
  const collapsed = state === "collapsed";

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

  // TODO: replace with the real number from your notifications API / WebSocket
  //   const unreadCount = 0;

  const links = (user && NAV_BY_ROLE[user.role]) || [];
  const roleLabel = user ? String(user.role).replace(/_/g, " ") : "";
  const fullName = profile ? `${profile.first_name} ${profile.last_name}` : "";
  //   const notificationsActive = pathname.startsWith("/dashboard/notifications");

  const itemCls = (active: boolean) =>
    [
      "relative h-11 cursor-pointer rounded-xl text-[14px] transition-colors",
      "hover:bg-[#eaf2ff] hover:text-[#0f55d6]",
      active
        ? "bg-[#dbe8ff] font-bold text-[#0f55d6] shadow-[inset_4px_0_0_#1a6cff]"
        : "font-medium text-[#3b4766]",
    ].join(" ");

  return (
    <Sidebar
      collapsible="icon"
      // white sidebar with a light blue border, like the design
      style={
        {
          "--sidebar": "#ffffff",
          "--sidebar-foreground": "#3b4766",
          "--sidebar-border": "#e8eef9",
        } as CSSProperties
      }
    >
      {/* Logo: full logo + collapse button when open, logo mark (click = open) when collapsed */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem
            className={`flex items-center gap-2 ${collapsed ? "justify-center" : "justify-between"}`}
          >
            {collapsed ? (
              <button
                type="button"
                onClick={toggleSidebar}
                aria-label="Open sidebar"
                title="Open sidebar"
                className="cursor-pointer rounded-xl outline-none transition hover:scale-105 hover:shadow-md focus-visible:ring-2 focus-visible:ring-[#1a6cfe] focus-visible:ring-offset-2"
              >
                <LogoMark />
              </button>
            ) : (
              <>
                <div className="overflow-hidden">
                  <LogoDashboard />
                </div>
              </>
            )}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Links of the current role */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-bold uppercase tracking-widest text-[#5b6783]">
            {roleLabel}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {links.map((link) => {
                const active = isLinkActive(pathname, link);
                return (
                  <SidebarMenuItem key={link.href}>
                    <SidebarMenuButton
                      tooltip={link.name}
                      className={itemCls(active)}
                      render={
                        <Link
                          to={link.href}
                          aria-current={active ? "page" : undefined}
                        />
                      }
                    >
                      {link.icon}
                      <span>{link.name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Notifications, logout, profile */}
      <SidebarFooter>
        <SidebarMenu className="gap-1">
          {/* <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Notifications"
              className={itemCls(notificationsActive)}
              render={
                <Link
                  to="/dashboard/notifications"
                  aria-current={notificationsActive ? "page" : undefined}
                />
              }
            >
              <LuBell />
              <span>Notifications</span>
            </SidebarMenuButton>
            {unreadCount > 0 && (
              <SidebarMenuBadge className="bg-[#c62828] text-white">
                {unreadCount > 99 ? "99+" : unreadCount}
              </SidebarMenuBadge>
            )}
          </SidebarMenuItem> */}

          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Log out"
              onClick={logout}
              className="h-11 cursor-pointer rounded-xl text-[14px] font-medium text-[#c62828] hover:bg-[#fdf0f0] hover:text-[#a11d1d]"
            >
              <LuLogOut />
              <span>Log out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        {/* Profile card (only the avatar shows when collapsed) */}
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
