import api from "@/APIs/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Avatar,
  AdminStatus,
  TableSkeleton,
  type ClinicAdmin,
} from "./Overview";

export type PageItem = number | "...";

export function getPaginationPages(
  currentPage: number,
  totalPages: number,
): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "...", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "...",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
}

const getInitials = (firstName: string, lastName: string) => {
  return `${firstName[0]}${lastName[0]}`.toUpperCase();
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

type metaType = {
  currentPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  itemCount: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages: number;
};

export default function Admins() {
  const [search, setSearch] = useState("");
  const [clinicAdmin, setClinicAdmin] = useState<ClinicAdmin[]>([]);
  const [meta, setMeta] = useState<metaType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  useEffect(() => {
    const getClinicAdmins = async () => {
      setIsLoading(true);
      // await new Promise((resolve) => setTimeout(resolve, 2000));
      const response = await api
        .get("clinic-admin/pagination", {
          params: {
            page: currentPage,
            limit: itemsPerPage,
          },
        })
        .then((res) => res.data);
      console.log(response);
      setClinicAdmin(response.data);
      setMeta(response.meta);
      setIsLoading(false);
    };
    getClinicAdmins();
  }, [currentPage]);

  //pagination
  const pages = getPaginationPages(currentPage, meta?.totalPages ?? 0);

  const filteredAdmins = clinicAdmin.filter((admin) => {
    const fullName = `${admin.first_name} ${admin.last_name}`.toLowerCase();

    return fullName.includes(search.trim().toLowerCase());
  });

  return (
    <>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-extrabold">Clinic admins</h2>
          <p className="text-sm text-[#5B6B80]">
            Accounts for the clinics you onboard.
          </p>
        </div>
        <Button className="hidden md:flex px-4.5 h-11 rounded-[14px] bg-[#1D6BF3] hover:bg-blue-700 text-sm font-semibold">
          <Plus /> Add clinic admin
        </Button>
      </div>

      <div className="mt-7 p-6  rounded-[20px] border border-[#EEF2F8] bg-white shadow-[0_6px_24px_rgba(15,23,42,0.035)]">
        <div className="flex justify-between items-center ">
          <div className=" relative">
            <Input
              placeholder="Search doctors, clinics..."
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-11 rounded-[12px] bg-white pl-9 "
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
          <NativeSelect className="">
            <NativeSelectOption value="">Sort: Newest</NativeSelectOption>
            <NativeSelectOption value="todo">Sort: Oldest</NativeSelectOption>
          </NativeSelect>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        </div>

        <div className="flex items-center justify-between gap-3 py-5">
          <div>
            <h3 className="text-[17px] font-bold text-[#0B1B3F]">
              Clinic admins
            </h3>
            <p className="mt-1 text-xs text-[#64748B]">
              Recently registered clinic administrators.
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="">
          <table className="w-full min-w-187.5 text-left">
            <thead>
              <tr className="border-b border-[#EEF2F8]">
                <th className="py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Clinic admin
                </th>
                <th className=" py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Phone
                </th>
                <th className=" py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  CIN
                </th>
                <th className=" py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Status
                </th>
                <th className=" py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Created
                </th>
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                <TableSkeleton rows={itemsPerPage} />
              ) : (
                filteredAdmins.map((admin) => (
                  <tr
                    key={admin.id}
                    className="border-b  border-[#EEF2F8] transition-colors hover:bg-[#F8FAFF]"
                  >
                    {/* Admin name and avatar */}
                    <td className="px-6 py-4">
                      <Avatar
                        photoUrl={admin.photo_url}
                        firstName={admin.first_name}
                        lastName={admin.last_name}
                      />
                    </td>
                    <td className="px-4 py-4 text-[12px] text-[#475569]">
                      {admin.phone || "—"}
                    </td>
                    <td className="px-4 py-4 text-[12px] text-[#475569]">
                      {admin.cin || "—"}
                    </td>
                    {/* Status */}
                    <td className="px-4 py-4">
                      <AdminStatus status={admin.status} />
                    </td>

                    <td className="px-6 py-4 text-[12px] text-[#64748B]">
                      {formatDate(admin.created_at)}
                    </td>
                  </tr>
                ))
              )}

              {filteredAdmins.length === 0 && (
                <tr>
                  <td className="px-6 py-12  text-center text-sm text-[#64748B]">
                    No clinic admins found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className=" mt-4 gap-3">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  {/* <PaginationPrevious href="#" /> */}
                  <PaginationPrevious
                    href="#"
                    aria-disabled={!meta?.hasPreviousPage}
                    className={
                      !meta?.hasPreviousPage
                        ? "pointer-events-none opacity-50"
                        : ""
                    }
                    onClick={(e) => {
                      e.preventDefault();

                      if (meta?.hasPreviousPage) {
                        setCurrentPage((prev) => prev - 1);
                      }
                    }}
                  />
                </PaginationItem>

                {/* {Array.from(
                  { length: meta?.totalPages ?? 0 },
                  (_, i) => i + 1,
                ).map((page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      href="#"
                      isActive={currentPage === page}
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentPage(page);
                      }}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))} */}
                {pages.map((page, index) => (
                  <PaginationItem key={`${page}-${index}`}>
                    {page === "..." ? (
                      <PaginationEllipsis />
                    ) : (
                      <PaginationLink
                        href="#"
                        isActive={currentPage === page}
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage(page);
                        }}
                      >
                        {page}
                      </PaginationLink>
                    )}
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext
                    href="#"
                    aria-disabled={!meta?.hasNextPage}
                    className={
                      !meta?.hasNextPage ? "pointer-events-none opacity-50" : ""
                    }
                    onClick={(e) => {
                      e.preventDefault();

                      if (meta?.hasNextPage) {
                        setCurrentPage((prev) => prev + 1);
                      }
                    }}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </div>

      <Sheet>
        <SheetTrigger
          render={
            <Button className="shadow-xl hover:bg-blue-700 active:scale-95 fixed bottom-22 right-4 z-40 w-12 h-12 bg-[#1D6BF3] px-1.5 py-0.5 rounded-[18px]">
              {" "}
              <Plus />{" "}
            </Button>
          }
        />
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add clinic admin</SheetTitle>
            <SheetDescription>
              Create the account of the person who will set up and manage a
              clinic.
            </SheetDescription>
          </SheetHeader>
          <div className="grid flex-1 auto-rows-min gap-6 px-4">
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-name">First name</Label>
              <Input
                placeholder="First name"
                className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-name">Last name</Label>
              <Input
                placeholder="Last name"
                className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-name">Email address</Label>
              <Input
                placeholder="Email"
                className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-name">
                <span>Phone</span>
              </Label>
              <Input
                placeholder="Admin phone number"
                className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-name">
                <span>Temporary password</span>
              </Label>
              <Input
                placeholder="Min. 8 characters"
                className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
              />
            </div>
          </div>
          <SheetFooter>
            <Button
              type="submit"
              className="bg-[#1D6BF3] hover:bg-blue-700 h-12 px-4.5 rounded-[14px] text-sm font-semibold"
            >
              Create clinic admin
            </Button>
            <SheetClose
              render={
                <Button variant="outline" className="h-10">
                  Close
                </Button>
              }
            />
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
