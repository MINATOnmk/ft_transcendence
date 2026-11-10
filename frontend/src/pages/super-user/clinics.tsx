import api from "@/APIs/api";
import { Input } from "@/components/ui/input";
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
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Avatar, TableSkeleton } from "./Overview";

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

// "id": "36c395d7-e20a-4532-9d62-b0c381a91ab5",
// "clinic_Admin_id": "55be48d1-959b-463e-a82c-54fea973b9c4",
// "created_by": {
//     "id": "55be48d1-959b-463e-a82c-54fea973b9c4",
//     "user_id": "ad8bf922-041b-4ba7-b81a-6617ee20edc2",
//     "first_name": "Jordan",
//     "last_name": "Kayden",
//     "phone": "3058102439",
//     "cin": "LJ9561",
//     "photo_url": "https://picsum.photos/seed/m7kMqMO8x/367/2137",
//     "status": "pending_registration",
//     "created_at": "2026-11-08T09:26:39.830Z",
//     "updated_at": "2026-11-08T09:26:39.830Z"
// },
// "name": "Heaney, Kirlin and Mohr",
// "description": "creature fan, engineer 🐙",
// "logo_url": "https://picsum.photos/seed/qKaEnWTg/1443/1039",
// "phone": "+13495195731",
// "city_id": "0e069755-5e8f-4e4b-93ae-47f7a8a79d52",
// "city": {
//     "id": "0e069755-5e8f-4e4b-93ae-47f7a8a79d52",
//     "name": "Al Hoceima",
//     "region": "Utah",
//     "created_at": "2026-11-08T09:26:35.801Z",
//     "updated_at": "2026-11-08T09:26:35.801Z"
// },
// "address": "6609 Wolff Forks\nWest Marshall\nMissouri\n87289",
// "latitude": "70.8346",
// "longitude": "32.9498",
// "website": "https://smart-kit.info",
// "status": "active",
// "created_at": "2026-11-08T09:26:39.850Z",
// "updated_at": "2026-11-08T09:26:39.850Z"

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

  const itemPerPage = 8;

  const filteredClinics = clinics.filter((clinic) =>
    clinic.name.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    const getClinics = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const response = await api
        .get("clinic/pagination", {
          params: {
            page: 1,
            limit: itemPerPage,
          },
        })
        .then((res) => res.data);
      console.log(response);
      setClinics(response);
      setIsLoading(false);
    };
    getClinics();
  }, []);

    //pagination
    // const pages = getPaginationPages(currentPage, meta?.totalPages ?? 0);

  return (
    <>
      <div>
        <h2 className="text-2xl font-extrabold">Clinics</h2>
        <p className="text-sm text-[#5B6B80]">
          All clinics are here, you can update or delte them
        </p>
      </div>
      <div className="mt-7 p-6 overflow-hidden rounded-[20px] border border-[#EEF2F8] bg-white shadow-[0_6px_24px_rgba(15,23,42,0.035)]">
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
                  Clinic
                </th>
                <th className="py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Clinic admin
                </th>
                <th className=" py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Docrors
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
                <TableSkeleton rows={itemPerPage} />
              ) : (
                filteredClinics.map((clinic) => (
                  <tr
                    key={clinic.id}
                    className="border-b border-[#EEF2F8] last:border-0 transition-colors hover:bg-[#F8FAFF]"
                  >
                    {/* Admin name and avatar */}
                    <td className=" flex items-center gap-3">
                      <div className="flex h-9 w-9  items-center justify-center overflow-hidden rounded-full bg-[#DBE8FD] text-[11px] font-bold text-[#1D4ED8]">
                        {clinic.logo_url ? (
                          <img src={clinic.logo_url} alt="" />
                        ) : (
                          clinic.name[0].toUpperCase()
                        )}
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
                        {/* <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#DBE8FD] text-[11px] font-bold text-[#1D4ED8]">
                          {
                            // admin.photo_url ? (
                            //   <img
                            //     src={admin.photo_url}
                            //     alt={`${admin.first_name} ${admin.last_name}`}
                            //     className="h-full w-full object-cover"
                            //   />
                            // )
                            // : (
                            getInitials(
                              clinic.created_by.first_name,
                              clinic.created_by.last_name,
                            )
                            // )
                          }
                        </div> */}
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


                    {/* Status */}
                    <td className=" py-4">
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
                    </td>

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
    </>
  );
}
