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
import { useState } from "react";

// Temporary clinic admin data
const clinicAdmins = [
  {
    id: 1,
    first_name: "Amine",
    last_name: "Khalid",
    phone: "+212 612 345 678",
    cin: "AB123456",
    photo_url: null,
    status: "active",
    created_at: "2026-10-12T10:00:00",
  },
  {
    id: 2,
    first_name: "Sarah",
    last_name: "Benali",
    phone: "+212 622 456 789",
    cin: "CD234567",
    photo_url: null,
    status: "active",
    created_at: "2026-09-28T10:00:00",
  },
  {
    id: 3,
    first_name: "Leila",
    last_name: "Bennani",
    phone: "+212 633 567 890",
    cin: "EF345678",
    photo_url: null,
    status: "active",
    created_at: "2026-09-03T10:00:00",
  },
  {
    id: 4,
    first_name: "Youssef",
    last_name: "Rami",
    phone: "+212 644 678 901",
    cin: "GH456789",
    photo_url: null,
    status: "pending_registration",
    created_at: "2026-10-29T10:00:00",
  },
  {
    id: 5,
    first_name: "Hanane",
    last_name: "Nouri",
    phone: "+212 655 789 012",
    cin: "IJ567890",
    photo_url: null,
    status: "suspended",
    created_at: "2026-08-15T10:00:00",
  },
  {
    id: 6,
    first_name: "Kamal",
    last_name: "Nawili",
    phone: "+212 655 789 012",
    cin: "IJ567890",
    photo_url: null,
    status: "active",
    created_at: "2026-08-15T10:00:00",
  },
  {
    id: 7,
    first_name: "Rayan",
    last_name: "Lwdriri",
    phone: "+212 635 739 019",
    cin: "IJ346532",
    photo_url: null,
    status: "pending_registration",
    created_at: "2026-08-15T10:00:00",
  },
  {
    id: 8,
    first_name: "Samir",
    last_name: "Rafii",
    phone: "+212 439 039 039",
    cin: "IJ235477",
    photo_url: null,
    status: "pending_registration",
    created_at: "2026-08-15T10:00:00",
  },
];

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

export default function Admins() {
  const [search, setSearch] = useState("");

  const filteredAdmins = clinicAdmins.filter((admin) => {
    const fullName = `${admin.first_name} ${admin.last_name}`.toLowerCase();

    return (
      fullName.includes(search.toLowerCase()) ||
      admin.phone.includes(search) ||
      admin.cin.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <>
      <div>
        <h2 className="text-2xl font-extrabold">Clinic admins</h2>
        <p className="text-sm text-[#5B6B80]">
          Accounts for the clinics you onboard.
        </p>
      </div>
      <div className="mt-7 p-6 overflow-hidden rounded-[20px] border border-[#EEF2F8] bg-white shadow-[0_6px_24px_rgba(15,23,42,0.035)]">
        <div className="flex justify-between items-center ">
          <div className=" relative">
            <Input
              placeholder="Search doctors, clinics..."
              type="text"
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
        {/* Table header */}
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
          <table className="w-full min-w-[750px] text-left">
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
              {filteredAdmins.map((admin) => (
                <tr
                  key={admin.id}
                  className="border-b border-[#EEF2F8] last:border-0 transition-colors hover:bg-[#F8FAFF]"
                >
                  {/* Admin name and avatar */}
                  <td className=" py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#DBE8FD] text-[11px] font-bold text-[#1D4ED8]">
                        {admin.photo_url ? (
                          <img
                            src={admin.photo_url}
                            alt={`${admin.first_name} ${admin.last_name}`}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          getInitials(admin.first_name, admin.last_name)
                        )}
                      </div>

                      <span className="whitespace-nowrap text-[13px] font-semibold text-[#0B1B3F]">
                        {admin.first_name} {admin.last_name}
                      </span>
                    </div>
                  </td>

                  <td className="whitespace-nowrap  py-4 text-[12px] text-[#475569]">
                    {admin.phone || "—"}
                  </td>

                  <td className=" py-4 text-[12px] text-[#475569]">
                    {admin.cin || "—"}
                  </td>

                  {/* Status */}
                  <td className=" py-4">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                        admin.status === "active"
                          ? "bg-[#DCFCE7] text-[#166534]"
                          : admin.status === "pending_registration"
                            ? "bg-[#FFEDD5] text-[#C2410C]"
                            : admin.status === "suspended"
                              ? "bg-[#FEE2E2] text-[#B91C1C]"
                              : "bg-[#F1F5F9] text-[#475569]"
                      }`}
                    >
                      {admin.status === "pending_registration"
                        ? "Pending"
                        : admin.status.charAt(0).toUpperCase() +
                          admin.status.slice(1)}
                    </span>
                  </td>

                  <td className="whitespace-nowrap py-4 text-[12px] text-[#64748B]">
                    {formatDate(admin.created_at)}
                  </td>
                </tr>
              ))}

              {filteredAdmins.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-12 text-center text-sm text-[#64748B]"
                  >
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
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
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
