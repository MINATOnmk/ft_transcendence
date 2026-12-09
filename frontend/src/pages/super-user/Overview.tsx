import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { IconType } from "react-icons";
import {
  Bell,
  Search,
} from "lucide-react";
import api from "@/APIs/api";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, getInitials } from "@/utils/helperFunctions";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/services/authService";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import { StateCard } from "@/components/custom-ui/StateCard";
import {
  LuActivity,
  LuCalendarDays,
  LuHospital,
  LuUsers,
} from "react-icons/lu";

export function StatCardSkeleton() {
  return (
    <div className="rounded-[20px] border border-[#EEF2F8] bg-white shadow-[0_4px_24px_rgba(15,23,42,0.04)] p-4 sm:p-5">
      <Skeleton className="h-10 w-10 rounded-[12px]" />
      <Skeleton className="mt-4 h-2.5 w-full" />
      <Skeleton className="mt-3 h-8 w-1/3" />
      <Skeleton className="mt-3 h-2.5 w-full" />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, index) => (
        <tr key={index}>
          <td className="p-4">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-36" />
              </div>
            </div>
          </td>

          <td className="p-4">
            <Skeleton className="h-4 w-24" />
          </td>

          <td className="p-4">
            <Skeleton className="h-5 w-20 rounded-full" />
          </td>

          <td className="p-4">
            <Skeleton className="h-4 w-24" />
          </td>
          <td className="p-4">
            <Skeleton className="h-4 w-24" />
          </td>
        </tr>
      ))}
    </>
  );
}

// Temporary statistics

export type ClinicAdmin = {
  user_id: string;
  updated_at: Date;
  cin: string;
  created_at: string;
  id: string;
  first_name: string;
  last_name: string;
  phone: string;
  photo_url: string;
  status: string;
};

type DashboardStats = {
  clinics: number;
  doctors: number;
  receptionists: number;
  patients: number;
};

type OverviewPagedHeaderProps = {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
};

function OverviewPagedHeader({ setSearch, search }: OverviewPagedHeaderProps) {
  return (
    <>
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1B3F]">
          Overview
        </h2>
        <p className="mt-1 text-sm text-[#5B6B80]">
          Manage every clinic on the platform in one place.
        </p>
      </div>

      <div className="hidden md:flex  items-center gap-3 ">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />

          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search admins..."
            className="h-11 rounded-[13px] border-[#E2E8F0] bg-white pl-9 text-[13px]"
          />
        </div>

        <Button
          variant="outline"
          size="icon"
          aria-label="Notifications"
          className="h-11 w-11 rounded-[13px] border-[#E2E8F0] bg-white"
        >
          <Bell size={18} className="text-[#475569]" />
        </Button>
      </div>
    </>
  );
}

type CardValues = {
  icon: IconType;
  iconColor: string;
  iconBg: string;
  title: string;
  value: number;
  subtitle: string;
};

function OverviewCard({
  icon,
  title,
  value,
  subtitle,
  iconColor,
  iconBg,
}: CardValues) {
  const Icon = icon;
  return (
    <div className="rounded-[20px] border border-[#EEF2F8] bg-white p-4 shadow-[0_4px_24px_rgba(15,23,42,0.04)] sm:p-5">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-[12px] ${iconBg}`}
      >
        <Icon className={`h-4.5 w-4.5 ${iconColor}`} />
      </div>

      <p className="mt-4 text-[13px] font-medium text-[#64748B]">{title}</p>

      <p className="mt-1 text-[27px] font-extrabold leading-tight tracking-tight text-[#0B1B3F]">
        {value}
      </p>

      <p className="mt-1 text-[11px] text-[#64748B]">{subtitle}</p>
    </div>
  );
}

type statsSectionProps = {
  stats: DashboardStats | null;
  isLoading: boolean;
};

const statistics: {
  title: string;
  key: keyof DashboardStats;
  subtitle: string;
  icon: IconType;
  iconBg: string;
  iconColor: string;
}[] = [
  {
    key: "clinics",
    title: "Total clinics",
    subtitle: "Across all clinics",
    icon: LuHospital,
    iconBg: "bg-[#DBE8FD]",
    iconColor: "text-[#1D4ED8]",
  },
  {
    key: "patients",
    title: "Patients",
    subtitle: "Across all clinics",
    icon: LuUsers,
    iconBg: "bg-[#D1FAE5]",
    iconColor: "text-[#047857]",
  },
  {
    key: "doctors",
    title: "Doctors",
    subtitle: "Across all clinics",
    icon: LuActivity,
    iconBg: "bg-[#EDE9FE]",
    iconColor: "text-[#6D28D9]",
  },
  {
    key: "receptionists",
    title: "Receptionists",
    subtitle: "Across all clinics",
    icon: LuCalendarDays,
    iconBg: "bg-[#FFEDD5]",
    iconColor: "text-[#C2410C]",
  },
];

function StatsSection({ stats, isLoading }: statsSectionProps) {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {isLoading ? (
        Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
      ) : !stats ? (
        <div className="col-span-full rounded-xl border border-[#EEF2F8] bg-white p-6 text-center text-sm text-[#64748B]">
          Statistics are currently unavailable.
        </div>
      ) : (
        statistics.map((stat, index) => (
          // <OverviewCard
          //   key={stat.key}
          //   icon={stat.icon}
          //   title={stat.title}
          //   value={stats[stat.key]}
          //   subtitle={stat.subtitle}
          //   iconColor={stat.iconColor}
          //   iconBg={stat.iconBg}
          // />
          <StateCard
            key={stat.key}
            title={stat.title}
            subtitle={stat.subtitle}
            number={stats[stat.key]}
            Icon={stat.icon}
            primary={index === 0}
          />
        ))
      )}
    </div>
  );
}
type AdminNameAndAvatarProps = {
  photoUrl: string | null;
  firstName: string;
  lastName: string;
};

export function Avatar({
  photoUrl,
  firstName,
  lastName,
}: AdminNameAndAvatarProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9  items-center justify-center overflow-hidden rounded-full bg-[#DBE8FD] text-[11px] font-bold text-[#1D4ED8]">
        {
          // i will use this code just when we have real photo url
          // photoUrl ? (
          //   <img
          //     src={photoUrl}
          //     alt={`${firstName} ${lastName}`}
          //     className="h-full w-full object-cover"
          //   />
          // ) : (
          //   getInitials(firstName, lastName)
          // )
          getInitials(firstName, lastName)
        }
      </div>

      <span className="whitespace-nowrap text-[13px] font-semibold text-[#0B1B3F]">
        {firstName} {lastName}
      </span>
    </div>
  );
}

export function AdminStatus({ status }: { status: string }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
        status === "finish_registration"
          ? "bg-[#DCFCE7] text-[#166534]"
          : status === "pending_registration"
            ? "bg-[#FFEDD5] text-[#C2410C]"
            : "bg-gray-400 text-gray-700"
      }`}
    >
      {status === "pending_registration"
        ? "Pendnig"
        : status === "finish_registration"
          ? "Complete"
          : "Unknown"}
    </span>
  );
}

export default function Overview() {
  const [search, setSearch] = useState("");
  const [clinicAdmins, setClinicAdmins] = useState<ClinicAdmin[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const getDashboardData = async () => {
      setIsLoading(true);

      try {
        const [adminsResult, statsResult] = await Promise.allSettled([
          api.get("clinic-admin/pagination", {
            params: {
              page: 1,
              limit: 8,
              sortOrder: "DESC",
            },
          }),
          api.get("super-user/dashboard"),
        ]);

        if (adminsResult.status === "fulfilled") {
          setClinicAdmins(adminsResult.value.data.data);
        } else {
          toast.error("Failed to load clinic admins.");
        }

        if (statsResult.status === "fulfilled") {
          setStats(statsResult.value.data);
        } else {
          toast.error("Failed to load dashboard statistics.");
        }
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    getDashboardData();
  }, []);

  return (
    <>
      {/* <OverviewPagedHeader setSearch={setSearch} search={search} /> */}
      <DashTitle
        subtitle="Overview"
        title="Clinic Overview"
        Description="Manage every clinic on the platform in one place."
      />

      <div className="w-full -mt-12 px-6 pb-18 md:px-12">
        <StatsSection isLoading={isLoading} stats={stats} />

        <div className="w-full mt-7 mb-14 md:mb-0 overflow rounded-[20px] border border-[#EEF2F8] bg-white shadow-[0_6px_24px_rgba(15,23,42,0.035)]">
          {/* Table header */}
          <div className="flex items-center justify-between gap-3 px-5 py-5 sm:px-6">
            <div>
              <h3 className="text-[17px] font-bold text-[#0B1B3F]">
                Clinic admins
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                Recently registered clinic administrators.
              </p>
            </div>

            <Button
              variant="ghost"
              className="h-9 shrink-0 px-2 text-xs font-semibold text-[#1D6BF3] hover:bg-blue-50"
            >
              View all
            </Button>
          </div>

          {/* Table */}
          <div className="">
            <table className="hidden md:table w-full min-w-187.5 text-left">
              <thead>
                <tr className="border-b border-[#EEF2F8]">
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Clinic admin
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Phone
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    CIN
                  </th>
                  {/* <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Status
                  </th> */}
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Created
                  </th>
                </tr>
              </thead>

              <tbody>
                {isLoading ? (
                  <TableSkeleton rows={8} />
                ) : (
                  clinicAdmins.map((admin) => (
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
                      {/* <td className="px-4 py-4">
                        <AdminStatus status={admin.status} />
                      </td> */}

                      <td className="px-6 py-4 text-[12px] text-[#64748B]">
                        {formatDate(admin.created_at)}
                      </td>
                    </tr>
                  ))
                )}

                {!isLoading && clinicAdmins.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-sm text-[#64748B]"
                    >
                      No clinic admins found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className="space-y-3 md:hidden">
              {isLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <div
                      key={index}
                      className="animate-pulse rounded-xl border border-[#EEF2F8] bg-white p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 rounded-full bg-[#EEF2F8]" />
                        <div className="flex-1 space-y-2">
                          <div className="h-3 w-32 rounded bg-[#EEF2F8]" />
                          <div className="h-3 w-44 rounded bg-[#EEF2F8]" />
                        </div>
                      </div>
                      <div className="mt-5 grid grid-cols-2 gap-4">
                        <div className="h-8 rounded bg-[#EEF2F8]" />
                        <div className="h-8 rounded bg-[#EEF2F8]" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : clinicAdmins.length === 0 ? (
                <div className="rounded-xl border border-[#EEF2F8] bg-white px-4 py-10 text-center">
                  <p className="text-sm font-medium text-[#0B1B3F]">
                    No clinic admins found
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Try adjusting your search.
                  </p>
                </div>
              ) : (
                clinicAdmins.map((admin) => (
                  <div
                    key={admin.id}
                    className="rounded-xl border border-[#EEF2F8] bg-white p-4 transition-colors hover:bg-[#F8FAFF]"
                  >
                    {/* Admin information */}
                    <div className="flex items-center gap-3">
                      <Avatar
                        photoUrl={admin.photo_url}
                        firstName={admin.first_name}
                        lastName={admin.last_name}
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#0B1B3F]">
                          {admin.first_name} {admin.last_name}
                        </p>
                        <p className="mt-1 text-[11px] text-[#94A3B8]">
                          Clinic admin
                        </p>
                      </div>

                      <div className="shrink-0">
                        <AdminStatus status={admin.status} />
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="my-4 border-t border-[#EEF2F8]" />

                    {/* Contact information */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                          Phone
                        </p>
                        <p className="mt-1.5 text-xs font-medium text-[#475569]">
                          {admin.phone || "—"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                          CIN
                        </p>
                        <p className="mt-1.5 text-xs font-medium text-[#475569]">
                          {admin.cin || "—"}
                        </p>
                      </div>
                    </div>

                    {/* Creation date */}
                    <div className="mt-4 flex items-center justify-between border-t border-[#EEF2F8] pt-3">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                        Created
                      </span>
                      <span className="text-xs font-medium text-[#64748B]">
                        {formatDate(admin.created_at)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
