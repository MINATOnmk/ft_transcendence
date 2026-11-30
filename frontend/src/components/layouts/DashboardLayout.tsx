import { Outlet, useLocation } from "react-router-dom";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "../ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { Separator } from "../ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";
import { ChatNotificationProvider } from "@/context/ChatNotificationContext";

export default function DashboardLayout() {
  const { pathname } = useLocation();

  const pathList = pathname.split("/");
  return (
    <ChatNotificationProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
              <SidebarTrigger className="-ml-1 cursor-pointer" />
              <Separator orientation="vertical" className="mr-2" />
              <Breadcrumb>
                <BreadcrumbList>
                  {pathList.map((ele: string, idx: number, arr: string[]) => {
                    if (ele.length === 0) return;
                    const isLast: boolean = arr.at(-1) === ele;
                    if (isLast) {
                      return (
                        <BreadcrumbItem key={idx} className="hidden md:block">
                          <BreadcrumbPage>{ele}</BreadcrumbPage>
                        </BreadcrumbItem>
                      );
                    }
                    return (
                      <div key={idx} className="hidden md:flex items-center gap-2">
                        <BreadcrumbItem className="hidden md:block">
                          <BreadcrumbLink href="#">{ele}</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator className="hidden md:block" />
                      </div>
                    );
                  })}
                </BreadcrumbList>
              </Breadcrumb>
          </header>
          <main className="flex h-dvh flex-1 flex-col overflow-y-auto bg-[#fbfffd]">
            <Outlet />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </ChatNotificationProvider>
  );
}
