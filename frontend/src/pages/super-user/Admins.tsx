import api from "@/APIs/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
} from "@/components/ui/sheet";

import { Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Avatar,
  AdminStatus,
  TableSkeleton,
  type ClinicAdmin,
} from "./Overview";
import { formatDate, getPaginationPages } from "@/utils/helperFunctions";
import { registerFormSchema, type registerSchema } from "@/types/zodSchemas";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldError } from "@/components/ui/field";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/services/authService";
import { Spinner } from "@/components/ui/spinner";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import { SuperUserDeleteButton } from "@/components/custom-ui/dialogs/SuperUserDeleteButton";

export type metaType = {
  currentPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  itemCount: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages: number;
};

export type SortOrder = "DESC" | "ASC";

export default function Admins() {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [clinicAdmin, setClinicAdmin] = useState<ClinicAdmin[]>([]);
  const [meta, setMeta] = useState<metaType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState<SortOrder>("DESC");
  const [refreshPage, setRefreshPage] = useState(0);
  const itemsPerPage = 8;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<registerSchema>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    const getClinicAdmins = async () => {
      try {
        setIsLoading(true);
        const response = await api
          .get("clinic-admin/pagination", {
            params: {
              page: currentPage,
              limit: itemsPerPage,
              search: search.trim(),
              sortOrder,
            },
          })
          .then((res) => res.data);
        setClinicAdmin(response.data);
        setMeta(response.meta);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    const timeout = setTimeout(() => {
      getClinicAdmins();
    }, 500);

    return () => clearTimeout(timeout);
  }, [currentPage, search, sortOrder, refreshPage]);

  //pagination
  const pages = getPaginationPages(currentPage, meta?.totalPages ?? 0);

  // after a delete: if it was the last row of the page, go back one page, else reload the list
  const handleDeleted = () => {
    if (clinicAdmin.length === 1 && currentPage > 1) setCurrentPage(currentPage - 1);
    else setRefreshPage((n) => n + 1);
  };

  const onSubmit = async (values: registerSchema) => {
    if (isCreating) return;

    setIsCreating(true);

    try {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { confirmPassword: _confirmPassword, phone: _phone, ...clinicAdminData } = values;
      await api.post("/clinic-admin/register", clinicAdminData);
      toast.success("Clinic admin created successfully.");
      reset();
      setIsOpen(false);
      setRefreshPage(refreshPage + 1);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <>
      <Sheet
        open={isOpen}
        onOpenChange={(open) => {
          if (!isCreating) setIsOpen(open);
        }}
      >
        <DashTitle
          subtitle="Admins"
          title="Clinic admins"
          Description="Accounts for the clinics you onboard."
        />

        {/* <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-extrabold">Clinic admins</h2>
            <p className="text-sm text-[#5B6B80]">
              Accounts for the clinics you onboard.
            </p>
          </div>
          <div className="hidden md:block">
            <Button
              onClick={() => setIsOpen(true)}
              className="flex px-4.5 h-11 rounded-[14px] bg-[#1D6BF3] hover:bg-blue-700 text-sm font-semibold"
            >
              <Plus />
              Add clinic admin
            </Button>
          </div>
        </div> */}

        <div className="-mt-12 px-6 pb-18 md:px-12">
          <div className="p-6 mb-14 md:mb-0  rounded-[20px] border border-[#EEF2F8] bg-white shadow-[0_6px_24px_rgba(15,23,42,0.035)]">
            <div className="flex flex-col md:flex-row w-full gap-4 md:gap-0 md:justify-between md:items-center ">
              <div className=" relative">
                <Input
                  placeholder="Search admins by name ..."
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-11 rounded-[12px] bg-white pl-9 "
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
              <div className=" flex justify-end gap-2">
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
                      <SelectItem
                        key="1"
                        value="DESC"
                        className="cursor-pointer"
                      >
                        Sort: Newest
                      </SelectItem>
                      <SelectItem
                        key="2"
                        value="ASC"
                        className="cursor-pointer"
                      >
                        Sort: Oldest
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <div className="hidden md:block">
                  <Button
                    onClick={() => setIsOpen(true)}
                    className="btnPrimary"
                  >
                    <Plus />
                    Add clinic admin
                  </Button>
                </div>
              </div>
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

            <div className="">
              <table className="hidden md:table  w-full  text-left">
                <thead>
                  <tr className="border-b border-[#EEF2F8]">
                    <th className="py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Clinic admin
                    </th>
                    <th className=" text-center py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Phone
                    </th>
                    <th className="text-center py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      CIN
                    </th>
                    {/* <th className="text-center py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Status
                    </th> */}
                    <th className=" text-center py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Created
                    </th>
                    <th className="text-center py-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {isLoading ? (
                    <TableSkeleton rows={itemsPerPage} />
                  ) : (
                    clinicAdmin.map((admin) => (
                      <tr
                        key={admin.id}
                        className="border-b  border-[#EEF2F8] transition-colors hover:bg-[#F8FAFF]"
                      >
                        {/* Admin name and avatar */}
                        <td className="py-4">
                          <Avatar
                            photoUrl={admin.photo_url}
                            firstName={admin.first_name}
                            lastName={admin.last_name}
                          />
                        </td>
                        <td className="py-4 text-[12px] text-center  text-[#475569]">
                          {admin.phone || "—"}
                        </td>
                        <td className="py-4 text-[12px] text-center  text-[#475569]">
                          {admin.cin || "—"}
                        </td>
                        {/* Status */}
                        {/* <td className=" py-4 text-center">
                          <AdminStatus status={admin.status} />
                        </td> */}

                        <td className="py-4 text-[12px] text-center text-[#64748B]">
                          {formatDate(admin.created_at)}
                        </td>
                        <td className="py-4 text-center">
                          <SuperUserDeleteButton
                            endpoint={`/clinic-admin/${admin.id}`}
                            label="Clinic admin"
                            name={`${admin.first_name} ${admin.last_name}`}
                            warning="This permanently deletes this clinic admin's account and their clinic, including its doctors' and receptionists' profiles and schedules."
                            onDeleted={handleDeleted}
                          />
                        </td>
                      </tr>
                    ))
                  )}

                  {!isLoading && clinicAdmin.length === 0 && (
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
                    {Array.from({ length: itemsPerPage }).map((_, index) => (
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
                ) : clinicAdmin.length === 0 ? (
                  <div className="rounded-xl border border-[#EEF2F8] bg-white px-4 py-10 text-center">
                    <p className="text-sm font-medium text-[#0B1B3F]">
                      No clinic admins found
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Try adjusting your search.
                    </p>
                  </div>
                ) : (
                  clinicAdmin.map((admin) => (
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

                      {/* Delete */}
                      <div className="mt-3 flex justify-end">
                        <SuperUserDeleteButton
                          endpoint={`/clinic-admin/${admin.id}`}
                          label="Clinic admin"
                          name={`${admin.first_name} ${admin.last_name}`}
                          warning="This permanently deletes this clinic admin's account and their clinic, including its doctors' and receptionists' profiles and schedules."
                          onDeleted={handleDeleted}
                        />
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

        <div className="block md:hidden">
          <Button
            onClick={() => setIsOpen(true)}
            className="shadow-xl hover:bg-blue-700 active:scale-95 fixed bottom-22 right-4 z-40 w-12 h-12 bg-[#1D6BF3] px-1.5 py-0.5 rounded-[18px]"
          >
            {" "}
            <Plus />{" "}
          </Button>
        </div>

        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add clinic admin</SheetTitle>
            <SheetDescription>
              Create the account of the person who will set up and manage a
              clinic.
            </SheetDescription>
          </SheetHeader>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-1 flex-col"
          >
            <div className="grid flex-1 auto-rows-min gap-6 px-4 py-4">
              <div className="grid gap-3">
                <Label htmlFor="firstName">First name</Label>
                <Input
                  id="firstName"
                  {...register("firstName")}
                  aria-invalid={!!errors.firstName}
                  placeholder="First name"
                  className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
                />
                {errors.firstName && (
                  <FieldError>{errors.firstName.message}</FieldError>
                )}
              </div>

              <div className="grid gap-3">
                <Label htmlFor="lastName">Last name</Label>
                <Input
                  id="lastName"
                  {...register("lastName")}
                  aria-invalid={!!errors.lastName}
                  placeholder="Last name"
                  className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
                />
                {errors.lastName && (
                  <FieldError>{errors.lastName.message}</FieldError>
                )}
              </div>

              <div className="grid gap-3">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  aria-invalid={!!errors.email}
                  placeholder="Email"
                  className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
                />
                {errors.email && (
                  <FieldError>{errors.email.message}</FieldError>
                )}
              </div>

              <div className="grid gap-3">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  {...register("password")}
                  aria-invalid={!!errors.password}
                  placeholder="Password"
                  className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
                />
                {errors.password && (
                  <FieldError>{errors.password.message}</FieldError>
                )}
              </div>

              <div className="grid gap-3">
                <Label htmlFor="confirmPassword">Confirm password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  {...register("confirmPassword")}
                  aria-invalid={!!errors.confirmPassword}
                  placeholder="Confirm password"
                  className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
                />
                {errors.confirmPassword && (
                  <FieldError>{errors.confirmPassword.message}</FieldError>
                )}
              </div>
            </div>

            <SheetFooter>
              <Button
                type="submit"
                disabled={isCreating}
                className="bg-[#1D6BF3] hover:bg-blue-700 h-12 px-4.5 rounded-[14px] text-sm font-semibold"
              >
                {isCreating ? (
                  <>
                    <Spinner />
                    Creating...
                  </>
                ) : (
                  "Create clinic admin"
                )}
              </Button>

              <SheetClose
                render={
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isCreating}
                    className="h-10"
                  >
                    Close
                  </Button>
                }
              />
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}
