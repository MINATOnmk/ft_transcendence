import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "../ui/sidebar";
import { AppSidebar } from "./app-sidebar";

export default function DashboardLayout() {
  return (
    <>
      {/* <div className="flex h-dvh overflow-hidden"> */}
      <SidebarProvider
        // style={
        //   {
        //     "--sidebar-width": "16rem",
        //     "--sidebar-width-mobile": "20rem",
        //   } as React.CSSProperties
        // }
      >
        <AppSidebar/>
        <main className="flex h-dvh flex-1 flex-col overflow-y-auto bg-slate-100">
          <SidebarTrigger />
          {<Outlet />}
        </main>
      </SidebarProvider>
      {/* </div> */}
    </>
  );
}
