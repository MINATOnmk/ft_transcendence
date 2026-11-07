import { Bell, Hospital, LayoutGridCircles, Plus, Users } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Home, Search, Heart, User } from "lucide-react";

const links = [
  {
    id: "0",
    path : "/super-user",
    icon: <LayoutGridCircles size={18}/>,
    title: "Overview",
  },
  {
    id: "1",
    path : "/super-user/admins",
    icon: <Users size={18}/>,
    title: "Admins",
  },
  {
    id: "2",
    path : "/super-user/clinics",
    icon: <Hospital size={18}/>,
    title: "Clinics",
  },
  {
    id: "3",
    path : "/super-user/profile",
    icon: <User size={18}/>,
    title: "Profile",
  },
];

export default function SuperUserLayout() {
  return (
    <>
      <div className="w-full min-h-screen flex flex-col lg:flex-row ">
        {/* <aside className="hidden lg:block w-64 h-screen bg-white px-4 py-6">
          <div className="flex gap-3 items-center">
            <div className="h-8 w-8 rounded-[11px] bg-[#1D6BF3] flex justify-center items-center">
              <Plus size={16} color="white" />
            </div>
            <h3 className="text-[20px]">
              Clinic <span className="text-[#1D6BF3]">Flow</span>
            </h3>
          </div>
          <p className="uppercase text-[11px] text-[#5B6B80] font-semibold mt-4">
            super admin
          </p>
          <div className="mt-3 h-[90%] ">
            <ul >{links.map((link) => {
              return (
              <>
                          <NavLink
              to={link.path}
              end
              className={({ isActive }) =>
                `flex items-center text-[#475569] gap-2.5 h-11 font-semibold  rounded-[12px] px-3 mb-1.5 flex-1 text- transition-colors ${
                  isActive
                    ? "text-blue-600 bg-[#E8F0FD]"
                    : "text-gray-500 hover:text-gray-900"
                }`
              }
            >
              {link.icon}
              <span>{link.title}</span>
            </NavLink>
              </>)
            })}</ul>
          </div>
        </aside> */}
        <aside className="hidden lg:flex lg:flex-col w-64 h-screen sticky top-0 bg-white border-r border-slate-100 px-5 py-7">

  {/* Logo */}
  <div className="flex gap-3 items-center px-2">
    <div className="h-9 w-9 rounded-xl bg-[#1D6BF3] flex justify-center items-center shadow-sm shadow-blue-200">
      <Plus size={19} color="white" strokeWidth={2.5} />
    </div>

    <h3 className="text-[20px] font-extrabold tracking-tight text-[#0B1B3F]">
      Clinic <span className="text-[#1D6BF3]">Flow</span>
    </h3>
  </div>

  {/* Section label */}
  <p className="uppercase text-[10px] tracking-[1.5px] text-slate-400 font-bold mt-10 mb-3 px-3">
    Super Admin
  </p>

  {/* Navigation */}
  <div className="mt-1 flex-1">
    <ul className="space-y-1.5">
      {links.map((link) => {
        return (
          <NavLink
            key={link.id}
            to={link.path}
            end
            className={({ isActive }) =>
              `relative flex items-center gap-3 h-11 font-semibold rounded-xl px-3 text-[13px] transition-all duration-200
              [&>svg]:shrink-0
              ${
                isActive
                  ? "bg-[#EAF1FE] text-[#1D6BF3] [&>svg]:text-[#1D6BF3]"
                  : "text-slate-500 hover:bg-slate-50 hover:text-[#0B1B3F] [&>svg]:text-slate-400"
              }`
            }
          >
            {link.icon}
            <span>{link.title}</span>
          </NavLink>
        );
      })}
    </ul>
  </div>

</aside>
        <header className="w-full h-16 px-4 py-3  flex justify-between items-center lg:hidden">
          <div className="text-[18px] font-extrabold">
            Clinic<span className="text-[#1D6BF3] ">Flow</span>
          </div>
          <div className="flex gap-2.5">
            <div className="h-11 w-11 rounded-[14px] bg-white border border-[#E2E8F0] flex justify-center items-center">
              <Bell size={18} className="text-[#475569]" />
            </div>
            <div className="h-10 w-10 bg-[#DBE8FD] rounded-full flex justify-center items-center font-bold text-[12px] text-[#1D4ED8] ">
              SA
            </div>
          </div>
        </header>
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg md:hidden">
          <div className="flex items-center justify-around h-18">
            {/* Home Link */}
            <NavLink
              to="/super-user"
              end
              className={({ isActive }) =>
                `flex flex-col items-center justify-center flex-1 h-full text-xs font-medium transition-colors ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-500 hover:text-gray-900"
                }`
              }
            >
              <LayoutGridCircles className="w-5 h-5 mb-1" />
              <span>Overview</span>
            </NavLink>

            {/* Explore/Search Link */}
            <NavLink
              to="/super-user/admins"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center flex-1 h-full text-xs font-medium transition-colors ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-500 hover:text-gray-900"
                }`
              }
            >
              <Users className="w-5 h-5 mb-1" />
              <span>Admins</span>
            </NavLink>

            {/* Favorites Link */}
            <NavLink
              to="/super-user/clinics"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center flex-1 h-full text-xs font-medium transition-colors ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-500 hover:text-gray-900"
                }`
              }
            >
              <Hospital className="w-5 h-5 mb-1" />
              <span>Clinics</span>
            </NavLink>

            {/* Profile Link */}
            <NavLink
              to="/super-user/profile"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center flex-1 h-full text-xs font-medium transition-colors ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-500 hover:text-gray-900"
                }`
              }
            >
              <User className="w-5 h-5 mb-1" />
              <span>Profile</span>
            </NavLink>
          </div>
        </nav>
        <main className="flex-1 bg-[#F5F8FF] px-4 lg:px-8 py-5">
          <Outlet />
        </main>
      </div>
    </>
  );
}
