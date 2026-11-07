import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Activity,
  Bell,
  CalendarDays,
  Hospital,
  Plus,
  Search,
  Users,
} from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useForm } from "react-hook-form";
import { registerFormSchema, type registerSchema } from "@/types/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/services/authService";

// Temporary statistics
const statistics = [
  {
    title: "Total clinics",
    value: "48",
    subtitle: "Registered clinics",
    icon: Hospital,
    iconBg: "bg-[#DBE8FD]",
    iconColor: "text-[#1D4ED8]",
  },
  {
    title: "Clinic admins",
    value: "52",
    subtitle: "Registered accounts",
    icon: Users,
    iconBg: "bg-[#D1FAE5]",
    iconColor: "text-[#047857]",
  },
  {
    title: "Doctors",
    value: "214",
    subtitle: "Across all clinics",
    icon: Activity,
    iconBg: "bg-[#EDE9FE]",
    iconColor: "text-[#6D28D9]",
  },
  {
    title: "Appointments today",
    value: "1,386",
    subtitle: "Across all clinics",
    icon: CalendarDays,
    iconBg: "bg-[#FFEDD5]",
    iconColor: "text-[#C2410C]",
  },
];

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
];

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

const getInitials = (firstName: string, lastName: string) => {
  return `${firstName[0]}${lastName[0]}`.toUpperCase();
};

export default function Overview() {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<registerSchema>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
  });

  const filteredAdmins = clinicAdmins.filter((admin) => {
    const fullName = `${admin.first_name} ${admin.last_name}`.toLowerCase();

    return (
      fullName.includes(search.toLowerCase()) ||
      admin.phone.includes(search) ||
      admin.cin.toLowerCase().includes(search.toLowerCase())
    );
  });

  const onCloseSheet = () => {
    setIsOpen(false);
    reset();
  };

  const onSubmit = async (data: registerSchema) => {
    console.log(data);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    try {
      // here we will call the api to create the clinic admin

      toast.success("clinic admin account created successfly");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
    setIsOpen(!isOpen);
    reset();
  };

  return (
    <>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1B3F]">
            Overview
          </h2>
          <p className="mt-1 text-sm text-[#5B6B80]">
            Manage every clinic on the platform in one place.
          </p>
        </div>

        <div className="flex w-full items-center gap-3 sm:w-auto">
          {/* Search */}
          <div className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />

            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search admins..."
              className="h-11 rounded-[13px] border-[#E2E8F0] bg-white pl-9 text-[13px]"
            />
          </div>

          {/* Notifications */}
          <Button
            variant="outline"
            size="icon"
            aria-label="Notifications"
            className="h-11 w-11 shrink-0 rounded-[13px] border-[#E2E8F0] bg-white"
          >
            <Bell className="h-[18px] w-[18px] text-[#475569]" />
          </Button>

          {/* Add admin */}

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <Button
              onClick={() => setIsOpen(true)}
              className="h-11 shrink-0 rounded-[13px] bg-[#1D6BF3] px-3 text-sm font-semibold hover:bg-blue-700 sm:px-4"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add clinic admin</span>
            </Button>
            <SheetContent >
              <SheetHeader>
                <SheetTitle>Add clinic admin</SheetTitle>
                <SheetDescription>
                  Create the account of the person who will set up and manage a
                  clinic.
                </SheetDescription>
              </SheetHeader>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className=" flex-1 flex flex-col px-4"
              >
                <div>
                  <Field className="gap-1.5 mb-4">
                    <FieldLabel className="text-[11px] font-semibold">
                      First name
                    </FieldLabel>
                    <Input
                      {...register("firstName")}
                      aria-invalid={!!errors.firstName}
                      placeholder="First name"
                      className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
                    />
                    {errors.firstName && (
                      <FieldError>{errors.firstName.message}</FieldError>
                    )}
                  </Field>
                  <Field className="gap-1.5 mb-4">
                    <FieldLabel className="text-[11px] font-semibold">
                      Last name
                    </FieldLabel>
                    <Input
                      {...register("lastName")}
                      aria-invalid={!!errors.lastName}
                      placeholder="Last name"
                      className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
                    />
                    {errors.lastName && (
                      <FieldError>{errors.lastName.message}</FieldError>
                    )}
                  </Field>
                  <Field className="gap-1.5 mb-4">
                    <FieldLabel className="text-[11px] font-semibold">
                      Email
                    </FieldLabel>
                    <Input
                      {...register("email")}
                      aria-invalid={!!errors.email}
                      placeholder="email"
                      className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
                    />
                    {errors.email && (
                      <FieldError>{errors.email.message}</FieldError>
                    )}
                  </Field>
                  <Field className="gap-1.5 mb-4">
                    <FieldLabel className="text-[11px] font-semibold">
                      Password
                    </FieldLabel>
                    <Input
                      {...register("password")}
                      aria-invalid={!!errors.password}
                      placeholder="Password"
                      className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
                    />
                    {errors.password && (
                      <FieldError>{errors.password.message}</FieldError>
                    )}
                  </Field>
                  <Field className="gap-1.5 mb-4">
                    <FieldLabel className="text-[11px] font-semibold">
                      Confirm password
                    </FieldLabel>
                    <Input
                      {...register("confirmPassword")}
                      aria-invalid={!!errors.confirmPassword}
                      placeholder="Confirm password"
                      className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
                    />
                    {errors.confirmPassword && (
                      <FieldError>{errors.confirmPassword.message}</FieldError>
                    )}
                  </Field>
                </div>
                <SheetFooter>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 text-[13px] rounded-[14px] font-semibold bg-blue-600/95 transition-colors hover:bg-blue-700"
                  >
                    {isSubmitting ? (
                      <Spinner className="size-4.5" />
                    ) : (
                      "Create clinic admin"
                    )}
                  </Button>

                  <Button
                    onClick={onCloseSheet}
                    variant="outline"
                    className="h-10"
                  >
                    Close
                  </Button>
                </SheetFooter>
              </form>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Statistics */}
      <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {statistics.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-[20px] border border-[#EEF2F8] bg-white p-4 shadow-[0_4px_24px_rgba(15,23,42,0.04)] sm:p-5"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-[12px] ${stat.iconBg}`}
              >
                <Icon className={`h-[18px] w-[18px] ${stat.iconColor}`} />
              </div>

              <p className="mt-4 text-[13px] font-medium text-[#64748B]">
                {stat.title}
              </p>

              <p className="mt-1 text-[27px] font-extrabold leading-tight tracking-tight text-[#0B1B3F]">
                {stat.value}
              </p>

              <p className="mt-1 text-[11px] text-[#64748B]">{stat.subtitle}</p>
            </div>
          );
        })}
      </div>

      {/* Clinic admins table */}
      <div className="mt-7 overflow-hidden rounded-[20px] border border-[#EEF2F8] bg-white shadow-[0_6px_24px_rgba(15,23,42,0.035)]">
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
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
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
                <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Status
                </th>
                <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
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
                  <td className="px-6 py-4">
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

                  <td className="whitespace-nowrap px-4 py-4 text-[12px] text-[#475569]">
                    {admin.phone || "—"}
                  </td>

                  <td className="px-4 py-4 text-[12px] text-[#475569]">
                    {admin.cin || "—"}
                  </td>

                  {/* Status */}
                  <td className="px-4 py-4">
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

                  <td className="whitespace-nowrap px-6 py-4 text-[12px] text-[#64748B]">
                    {formatDate(admin.created_at)}
                  </td>
                </tr>
              ))}

              {filteredAdmins.length === 0 && (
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
        </div>

        {/* Table footer */}
        <div className="border-t border-[#EEF2F8] px-6 py-3">
          <p className="text-[11px] text-[#94A3B8]">
            Showing {filteredAdmins.length} of {clinicAdmins.length} clinic
            admins
          </p>
        </div>
      </div>
    </>
  );
}
