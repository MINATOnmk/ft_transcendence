import api from "@/APIs/api";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Avatar, TableSkeleton } from "./Overview";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { metaType, SortOrder } from "./Admins";
import { formatDate, getPaginationPages } from "@/utils/helperFunctions";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/services/authService";
import { DashTitle } from "@/components/custom-ui/DashTitle";

// Temporary clinic admin data
const clinicAdmins = [
  {
    id: 1,
    clinic_name: "Atlas Medical Center",
    first_name: "Amine",
    doctors: 12,
    reception: 22,
    last_name: "Khalid",
    phone: "+212 612 345 678",
    cin: "AB123456",
    photo_url: null,
    status: "active",
    created_at: "2026-10-12T10:00:00",
  },
  {
    id: 2,
    clinic_name: "Atlas Medical Center",
    doctors: 27,
    reception: 36,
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
    clinic_name: "Atlas Medical Center",
    doctors: 46,
    reception: 84,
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
    clinic_name: "Atlas Medical Center",
    doctors: 128,
    reception: 298,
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
    clinic_name: "Atlas Medical Center",
    doctors: 201,
    reception: 321,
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
    clinic_name: "Atlas Medical Center",
    doctors: 5,
    reception: 123,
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
    clinic_name: "Atlas Medical Center",
    doctors: 55,
    reception: 103,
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
    clinic_name: "Atlas Medical Center",
    doctors: 309,
    reception: 503,
    first_name: "Samir",
    last_name: "Rafii",
    phone: "+212 439 039 039",
    cin: "IJ235477",
    photo_url: null,
    status: "pending_registration",
    created_at: "2026-08-15T10:00:00",
  },
];

type Clinic = {
  id: string;
  name: string;
  logo_url: string | null;
  phone: string;
  address: string;
  status: string;
  created_at: string;
  doctorsCount: number;
  city: {
    name: string;
  };

  created_by: {
    first_name: string;
    last_name: string;
    photo_url: string;
  };
};

export default function Clinics() {
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [meta, setMeta] = useState<metaType | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>("DESC");
  const [currentPage, setCurrentPage] = useState(1);

  const itemPerPage = 8;

  useEffect(() => {
    const getClinics = async () => {
      try {
        setIsLoading(true);
        // await new Promise((resolve) => setTimeout(resolve, 2000));
        const response = await api
          .get("clinic/pagination", {
            params: {
              page: currentPage,
              limit: itemPerPage,
              search: search.trim(),
              sortOrder,
            },
          })
          .then((res) => res.data);
        setClinics(response.data);
        setMeta(response.meta);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    const timeout = setTimeout(() => {
      getClinics();
    }, 500);

    return () => clearTimeout(timeout);
  }, [currentPage, search, sortOrder]);

  //pagination
  const pages = getPaginationPages(currentPage, meta?.totalPages ?? 0);

  return (
    <>
      <DashTitle
        subtitle="Clinics"
        title="Clinics List"
        Description="All clinics are here, you can update or delete them"
      />
      {/* <div>
        <h2 className="text-2xl font-extrabold">Clinics</h2>
        <p className="text-sm text-[#5B6B80]">
          All clinics are here, you can update or delte them
        </p>
      </div> */}
      <div className="-mt-12 px-6 pb-18 md:px-12">
        <div className="p-6 mb-14 md:mb-0  overflow-hidden rounded-[20px] border border-[#EEF2F8] bg-white shadow-[0_6px_24px_rgba(15,23,42,0.035)]">
          <div className="flex flex-col md:flex-row w-full gap-4 md:gap-0 md:justify-between md:items-center ">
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
            <div className="flex justify-end">
              <Select
                value={sortOrder}
                onValueChange={(value: SortOrder | null) => {
                  if (value) setSortOrder(value);
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className=" w-36 rounded-[12px] border border-[#E2E8F0] bg-white px-3 text-sm font-medium text-[#0B1B3F] shadow-none hover:border-[#1D6BF3] focus:ring-2 focus:ring-[#1D6BF3]/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-[12px] border border-[#E2E8F0] bg-white p-0.5 shadow-md">
                  <SelectGroup>
                    <SelectLabel>Sort by date</SelectLabel>
                    <SelectItem key="1" value="DESC" className="cursor-pointer">
                      Sort: Newest
                    </SelectItem>
                    <SelectItem key="2" value="ASC" className="cursor-pointer">
                      Sort: Oldest
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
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
            <table className="hidden md:table w-full text-left">
              <thead>
                <tr className="border-b border-[#EEF2F8]">
                  <th className="py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Clinic
                  </th>
                  <th className="py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Clinic admin
                  </th>
                  <th className=" py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Docrors
                  </th>
                  {/* <th className=" py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Status
                  </th> */}
                  <th className=" py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Created
                  </th>
                </tr>
              </thead>

              <tbody>
                {isLoading ? (
                  <TableSkeleton rows={itemPerPage} />
                ) : (
                  clinics.map((clinic) => (
                    <tr
                      key={clinic.id}
                      className="border-b border-[#EEF2F8] last:border-0 transition-colors hover:bg-[#F8FAFF]"
                    >
                      {/* Admin name and avatar */}
                      <td className=" flex items-center gap-3">
                        <div className="flex h-9 w-9  items-center justify-center overflow-hidden rounded-full bg-[#DBE8FD] text-[11px] font-bold text-[#1D4ED8]">
                          {
                            // clinic.logo_url ?
                            //  (
                            //   <img src={clinic.logo_url} alt="" />
                            // ) :
                            clinic.name[0].toUpperCase()
                          }
                        </div>
                        <div>
                          <div className="text-sm font-semibold">
                            {clinic.name}
                          </div>
                          <div className="text-[13px] text-[#5B6B80] ">
                            {clinic.city.name}
                          </div>
                        </div>
                      </td>
                      <td className=" py-4">
                        <div className="flex items-center gap-3">
                          <Avatar
                            photoUrl={clinic.created_by.photo_url}
                            firstName={clinic.created_by.first_name}
                            lastName={clinic.created_by.last_name}
                          />
                        </div>
                      </td>

                      <td className=" px-4 py-4 text-[12px] text-[#475569]">
                        {clinic.doctorsCount || "—"}
                      </td>

                      {/* <td className=" py-4">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                            clinic.status === "active"
                              ? "bg-[#DCFCE7] text-[#166534]"
                              : clinic.status === "closed"
                                ? "bg-[#FEE2E2] text-[#B91C1C]"
                                : "bg-[#F1F5F9] text-[#475569]"
                          }`}
                        >
                          {clinic.status === "active" ? "Active" : "Closed"}
                        </span>
                      </td> */}

                      <td className="whitespace-nowrap py-4 text-[12px] text-[#64748B]">
                        {formatDate(clinic.created_at)}
                      </td>
                    </tr>
                  ))
                )}

                {clinicAdmins.length === 0 && (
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
            {/* Mobile clinics cards */}
            <div className="space-y-3 md:hidden">
              {isLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: itemPerPage }).map((_, index) => (
                    <div
                      key={index}
                      className="animate-pulse rounded-xl border border-[#EEF2F8] bg-white p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 rounded-xl bg-[#EEF2F8]" />
                        <div className="flex-1 space-y-2">
                          <div className="h-3 w-32 rounded bg-[#EEF2F8]" />
                          <div className="h-3 w-20 rounded bg-[#EEF2F8]" />
                        </div>
                        <div className="h-6 w-16 rounded-full bg-[#EEF2F8]" />
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-4">
                        <div className="h-8 rounded bg-[#EEF2F8]" />
                        <div className="h-8 rounded bg-[#EEF2F8]" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : clinics.length === 0 ? (
                <div className="rounded-xl border border-[#EEF2F8] bg-white px-4 py-10 text-center">
                  <p className="text-sm font-medium text-[#0B1B3F]">
                    No clinics found
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Try adjusting your search.
                  </p>
                </div>
              ) : (
                clinics.map((clinic) => (
                  <div
                    key={clinic.id}
                    className="rounded-xl border border-[#EEF2F8] bg-white p-4 transition-colors hover:bg-[#F8FAFF]"
                  >
                    {/* Clinic header */}
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#DBE8FD] text-sm font-bold text-[#1D4ED8]">
                        {/* i have to use this when there is real photos */}
                        {/* {clinic.logo_url 
                        ? 
                        (
                            <img
                            src={clinic.logo_url}
                            alt={`${clinic.name} logo`}
                            className="h-full w-full object-cover"
                            />
                        ) 
                        :  */}

                        {clinic.name?.[0]?.toUpperCase() || "C"}

                        {/* } */}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#0B1B3F]">
                          {clinic.name}
                        </p>
                        <p className="mt-1 text-xs text-[#64748B]">
                          {clinic.city?.name || "City not specified"}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                          clinic.status === "active"
                            ? "bg-[#DCFCE7] text-[#166534]"
                            : clinic.status === "closed"
                              ? "bg-[#FEE2E2] text-[#B91C1C]"
                              : "bg-[#F1F5F9] text-[#475569]"
                        }`}
                      >
                        {clinic.status === "active" ? "Active" : "Closed"}
                      </span>
                    </div>

                    {/* Clinic admin */}
                    <div className="mt-4 rounded-lg bg-[#F8FAFF] p-3">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                        Created by
                      </p>

                      <Avatar
                        photoUrl={clinic.created_by.photo_url}
                        firstName={clinic.created_by.first_name}
                        lastName={clinic.created_by.last_name}
                      />
                    </div>

                    {/* Clinic details */}
                    <div className="my-4 grid grid-cols-2 gap-x-4 gap-y-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                          Doctors
                        </p>
                        <p className="mt-1.5 text-sm font-semibold text-[#0B1B3F]">
                          {clinic.doctorsCount}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                          Phone
                        </p>
                        <p className="mt-1.5 break-words text-xs font-medium text-[#475569]">
                          {clinic.phone || "—"}
                        </p>
                      </div>

                      <div className="col-span-2">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                          Address
                        </p>
                        <p className="mt-1.5 text-xs font-medium text-[#475569]">
                          {clinic.address || "—"}
                        </p>
                      </div>
                    </div>

                    {/* Creation date */}
                    <div className="flex items-center justify-between border-t border-[#EEF2F8] pt-3">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                        Created
                      </span>
                      <span className="text-xs font-medium text-[#64748B]">
                        {formatDate(clinic.created_at)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className=" mt-4 gap-3">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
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
                        !meta?.hasNextPage
                          ? "pointer-events-none opacity-50"
                          : ""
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
      </div>
    </>
  );
}
