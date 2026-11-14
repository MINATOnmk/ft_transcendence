import { Outlet } from "react-router-dom";
import { SidebarInset, SidebarProvider } from "../ui/sidebar";
import { AppSidebar } from "./app-sidebar";

export default function DashboardLayout() {
  return (
    <>
      {/* <div className="flex h-dvh overflow-hidden"> */}
      <SidebarProvider
      >
        
        <AppSidebar/>
        <SidebarInset>
            <main className="flex h-dvh flex-1 flex-col overflow-y-auto bg-slate-100">
            
            {<Outlet />}
            </main>
        </SidebarInset>
      </SidebarProvider>
      {/* </div> */}
    </>
  );
}
