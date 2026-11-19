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
import { LuLogOut } from "react-icons/lu";
import { useAuth } from "@/context/useAuth";
import { Button } from "../ui/button";

export default function DashboardLayout() {
  const { pathname } = useLocation();
  const { logout } = useAuth();

  const pathList = pathname.split("/");
  console.log(pathList);
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between border-b px-4">
            <div className="flex shrink-0 items-center gap-2"> 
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
                      <>
                        <BreadcrumbItem key={idx} className="hidden md:block">
                          <BreadcrumbLink href="#">{ele}</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator className="hidden md:block" />
                      </>
                    );
                  })}
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            <div>
              <Button
                variant={"ghost"}
                onClick={logout}
                className="cursor-pointer border-2 border-red-400 text-red-400 font-bold hover:border-red-500 hover:text-red-500 hover:bg-red-500/10"
              >
                <LuLogOut />
                <span>Log out</span>
              </Button>
            </div>
          </header>
          <main className="p-3 sm:p-5 flex h-dvh flex-1 flex-col overflow-y-auto bg-slate-100">
            <Outlet />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
