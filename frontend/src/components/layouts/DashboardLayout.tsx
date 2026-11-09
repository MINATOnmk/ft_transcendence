import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "../ui/sidebar";
import { AppSidebar } from "./app-sidebar";

export default function DashboardLayout() {
  return (
    <>
      <div className="flex h-dvh overflow-hidden">
        <SidebarProvider>
          <AppSidebar />
          <main className="min-w-0 flex-1 overflow-y-auto p-1 bg-accent">
            <SidebarTrigger />
            {<Outlet />}
          </main>
        </SidebarProvider>
      </div>
    </>
  );
}
