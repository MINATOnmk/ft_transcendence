import type { CSSProperties, ReactNode } from "react";
import {
  LuCalendarCheck,
  LuClock,
  LuHospital,
  LuLayoutDashboard,
  LuMessageCircle,
  LuSearch,
  LuUser,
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
      name: "Schedules",
      href: "/dashboard/reception/schedule",
      icon: <LuClock />,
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
    {
      name: "My schedule",
      href: "/dashboard/doctor/schedule",
      icon: <LuClock />,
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

  let links: NavLink[] = [];
  let roleLabel = "";
  if (user) {
    const roleLinks = NAV_BY_ROLE[user.role];
    if (roleLinks) {
      links = roleLinks;
    }
    roleLabel = String(user.role).replace(/_/g, " ");
  }

  function isActive(link: NavLink) {
    if (link.end) {
      return pathname === link.href;
    }
    return pathname.startsWith(link.href);
  }

  function getLinkClassName(link: NavLink) {
    if (isActive(link)) {
      return LINK_BASE + " " + LINK_ACTIVE;
    }
    return LINK_BASE + " " + LINK_NORMAL;
  }

  let profileImage = null;
  let profileDetails = null;
  let initials = "";

  if (profile) {
    const fullName = profile.first_name + " " + profile.last_name;
    if (profile.first_name) {
      initials = profile.first_name.charAt(0).toUpperCase();
    }
    if (profile.last_name) {
      initials = initials + profile.last_name.charAt(0).toUpperCase();
    }

    if (profile.photo_url) {
      profileImage = (
        <AvatarImage
          src={profile.photo_url}
          alt={fullName + " profile picture"}
        />
      );
    }

    profileDetails = (
      <div className="min-w-0 group-data-[collapsible=icon]:hidden">
        <p className="truncate text-sm font-extrabold capitalize text-[#0b1437]">
          {fullName}
        </p>
        <p className="truncate text-xs capitalize text-[#5b6783]">
          {roleLabel.toLowerCase()}
        </p>
      </div>
    );
  }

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

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-bold uppercase tracking-widest text-[#5b6783]">
            {roleLabel}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {links.map(function (link) {
                return (
                  <SidebarMenuItem key={link.href}>
                    <SidebarMenuButton
                      tooltip={link.name}
                      className={getLinkClassName(link)}
                      render={<Link to={link.href} />}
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

      <SidebarFooter>
        <ModalLogOut logout={logout} />

        <div className="mt-1 flex items-center gap-3 rounded-2xl border border-[#e8eef9] bg-[#f9fbff] p-2.5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:p-0">
          <Avatar className="size-9 shrink-0">
            {profileImage}
            <AvatarFallback className="bg-[#dbe8ff] text-sm font-extrabold text-[#1a56c4]">
              {initials}
            </AvatarFallback>
          </Avatar>

          {profileDetails}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
