import {
  LuBell,
  LuCircleCheckBig,
  LuLayoutDashboard,
  LuLogOut,
  LuTicketPlus,
  LuTicketsPlane,
  LuUser,
  LuUserPlus,
} from "react-icons/lu";
import { NavLink, Outlet } from "react-router-dom";
import { Logo } from "../UI/Logo";

export default function DashboardLayout() {
  const user = {
    name: "nawal tanjawiya",
    rule: "reception",
  };

  const links =
    user.rule === "reception"
      ? [
          { name: "Overview", href: "", icon: <LuLayoutDashboard /> },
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
      : [];

  return (
    <>
      <div className="flex h-screen">
        <aside className="w-64 h-full bg-[#f4f5f9] border-r border-gray-200 shrink-0 flex flex-col transition-all duration-300 overflow-hidden">
          <div className="flex flex-col items-start gap-1 px-6 py-2">
            <Logo />
          </div>

          <p className="px-6 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Reception
          </p>
          <nav className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="flex flex-col gap-1">
              {links.map((ele) => (
                <li key={ele.name}>
                  <NavLink
                    to={ele.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-blue-100 hover:text-[#1a6cfe]"
                  >
                    <span className="text-lg shrink-0">{ele.icon}</span>
                    <span className="truncate">{ele.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="flex-1 flex flex-col min-w-0">
          <nav className="h-16 shrink-0 bg-[#f4f5f9] border-b border-gray-200 flex items-center justify-between px-6">
            <div className="flex items-center gap-3 min-w-0">
              <div className="rounded-full text-[#1a6cfe] bg-blue-100 p-2 text-lg shrink-0">
                <LuUser />
              </div>
              <p className="text-sm font-medium text-gray-800 truncate">
                {user.name}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Notifications"
                className="rounded-full text-[#1a6cfe] bg-blue-100 p-2 text-lg cursor-pointer transition-colors hover:bg-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <LuBell />
              </button>

              <button
                type="button"
                aria-label="Log out"
                // onClick={handleLogout}
                className="rounded-full text-red-600 bg-red-100 p-2 text-lg cursor-pointer transition-colors hover:bg-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              >
                <LuLogOut />
              </button>
            </div>
          </nav>

          <main className="flex-1 overflow-y-auto p-5">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
