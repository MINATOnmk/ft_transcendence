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

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default function DashboardLayout() {
  const { pathname } = useLocation();

  const pathList = pathname.split("/").filter((ele) => ele && !UUID_RE.test(ele));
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
                    const isLast: boolean = idx === arr.length - 1;
                    if (isLast) {
                      return (
                        <BreadcrumbItem key={idx} className="hidden md:block">
                          <BreadcrumbPage className="cursor-default">{ele}</BreadcrumbPage>
                        </BreadcrumbItem>
                      );
                    }
                    return (
                      <div key={idx} className="hidden md:flex items-center gap-2">
                        <BreadcrumbItem className="hidden md:block">
                          <BreadcrumbLink className="cursor-default hover:text-muted-foreground" href="#">{ele}</BreadcrumbLink>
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
