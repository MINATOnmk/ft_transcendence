import { ClinicFlowMark } from "@/components/custom-ui/Logo";
import { Bell, Hospital, LayoutGridCircles, Users } from "lucide-react";
import { Home, Search, Heart, User } from "lucide-react"; // Example using Lucide icons
import { useState } from "react";
import { NavLink } from "react-router-dom";

function BottomNav() {
  // Track the ID of the currently selected tab
  const [activeTab, setActiveTab] = useState("home");

  const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "explore", label: "Explore", icon: Search },
    { id: "favorites", label: "Favorites", icon: Heart },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          // Check if this specific tab is the selected one
          const isSelected = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)} // Update state when clicked
              className={`flex flex-col items-center justify-center flex-1 h-full text-xs font-medium transition-colors ${
                isSelected
                  ? "text-blue-600 font-bold" // Styles when clicked/selected
                  : "text-gray-500 hover:text-gray-900" // Default styles
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default function SuperUserPage() {
  return (
    <>
      <aside className="hidden lg:block w-64 h-screen bg-teal-300"></aside>
      <header className="w-full px-4 py-3  flex justify-between items-center lg:hidden">
        <div className="flex items-center gap-2 text-[18px] font-extrabold">
          <ClinicFlowMark />
            <span>Clinic<span className="text-[#1D6BF3] ">Flow</span></span>
        </div>
        <div className="flex gap-2.5">
          <div className="h-11 w-11 rounded-[14px] bg-white border border-[#E2E8F0] flex justify-center items-center">
            <Bell size={18} className="text-[#475569]" />
          </div>
          <div className="h-10 w-10 bg-[#DBE8FD] rounded-full flex justify-center items-center font-bold text-[12px] text-[#1DE4D8] ">
            SA
          </div>
        </div>
      </header>
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg md:hidden">
  <div className="flex items-center justify-around h-18">
    {/* Home Link */}
    <NavLink
      to="#"
      className={({ isActive }) =>
        `flex flex-col items-center justify-center flex-1 h-full text-xs font-medium transition-colors ${
          isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-900"
        }`
      }
    >
      <LayoutGridCircles className="w-5 h-5 mb-1" />
      <span>Overview</span>
    </NavLink>

    {/* Explore/Search Link */}
    <NavLink
      to="#"
      className={({ isActive }) =>
        `flex flex-col items-center justify-center flex-1 h-full text-xs font-medium transition-colors ${
          isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-900"
        }`
      }
    >
      <Users className="w-5 h-5 mb-1" />
      <span>Admins</span>
    </NavLink>

    {/* Favorites Link */}
    <NavLink
      to="#"
      className={({ isActive }) =>
        `flex flex-col items-center justify-center flex-1 h-full text-xs font-medium transition-colors ${
          isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-900"
        }`
      }
    >
      <Hospital className="w-5 h-5 mb-1" />
      <span>Clinics</span>
    </NavLink>

    {/* Profile Link */}
    <NavLink
      to="#"
      className={({ isActive }) =>
        `flex flex-col items-center justify-center flex-1 h-full text-xs font-medium transition-colors ${
          isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-900"
        }`
      }
    >
      <User className="w-5 h-5 mb-1" />
      <span>Profile</span>
    </NavLink>
  </div>
      </nav>;
    </>
  );
}

