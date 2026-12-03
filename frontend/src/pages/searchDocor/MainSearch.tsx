import SearchBarPatient from "@/components/layouts/SearchBarPatient";
import { useEffect, useState } from "react";
import { DoctorRow } from "@/components/layouts/DoctorRow";
import type { Doctor, DoctorSearchFilters } from "@/types/doctor";
import { DOCTOR_SORT_OPTIONS, searchDoctors, type DoctorSort } from "@/APIs/doctorSearchApi";
import type { ApiDoctor, Pagination, SearchResponse } from "@/APIs/doctorSearchApi";

const pageBtn = "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border px-3.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";
const pageBtnIdle = "border-brand-line bg-white text-brand hover:bg-brand-soft";
const pageBtnActive = "border-brand bg-brand text-white";
const PAGE_SIZE = 10;

function getPageItems(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const sorted = [...new Set([1, total, current - 1, current, current + 1])]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);

  const items: (number | "…")[] = [];
  sorted.forEach((n, i) => {
    const gap = i > 0 ? n - sorted[i - 1] : 0;
    if (gap === 2) items.push(n - 1);
    else if (gap > 2) items.push("…");
    items.push(n);
  });
  return items;
}

function toStringArray(value: string | string[] | null | undefined): string[] {
  if (Array.isArray(value)) return value;
  return value ? [value] : [];
}

function mapDoctor(doctor: ApiDoctor): Doctor {
  const city =
    typeof doctor.clinic?.city === "string"
      ? doctor.clinic.city
      : doctor.clinic?.city?.name ?? doctor.city ?? "";

  return {
    id: doctor.id,
    clinic_id:doctor.clinic_id,
    user_id:doctor.user_id,
    name:
      doctor.name ??
      `${doctor.first_name ?? ""} ${doctor.last_name ?? ""}`.trim(),
    speciality: doctor.speciality ?? doctor.specialty?.name ?? "",
    languages: toStringArray(doctor.languages ?? doctor.language),
    education: toStringArray(doctor.education),
    services: toStringArray(doctor.services),
    phone: doctor.phone ?? null,
    isActive: doctor.is_active,
    photoUrl: doctor.photo_url,
    city,
    nextAvailable: doctor.nextAvailable ?? null,
    experienceYears: doctor.experienceYears,
  };
}

function useDoctorSearch(
  query: DoctorSearchFilters,
  sort: DoctorSort,
  page: number,
  limit: number,
) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const { name, speciality, city } = query;

  useEffect(() => {
    const controller = new AbortController();

    async function fetchDoctors() {
      setStatus("loading");

      try {
        const searchParams = { name, speciality, city, sort, page, limit };
        const response: SearchResponse = await searchDoctors(searchParams, controller.signal);

        setDoctors(response.data.map(mapDoctor));
        setPagination(response.pagination);
        setStatus("success");
      } catch (error) {
        if (controller.signal.aborted) return;

        console.error("Failed to fetch doctors:", error);
        setDoctors([]);
        setPagination(null);
        setStatus("error");
      }
    }

    void fetchDoctors();

    return () => controller.abort();
  }, [name, speciality, city, sort, page, limit]);

  return { doctors, pagination, status };
}

function MainSearch() {
  const [filters, setFilters] = useState<DoctorSearchFilters>({
    name: "",
    speciality: "",
    city: "",
  });
  const [sort, setSort] = useState<DoctorSort>("name_asc");
  const [currentPage, setCurrentPage] = useState(1);

  const { doctors, pagination, status } = useDoctorSearch(
    filters,
    sort,
    currentPage,
    PAGE_SIZE,
  );
  const isLoading = status === "loading";
  const totalPages = pagination?.totalPages ?? 0;

  function goToNextPage() {
    if (currentPage < totalPages) setCurrentPage((prevPage) => prevPage + 1);
  }

  function goToPrevPage() {
    if (currentPage > 1) setCurrentPage((prevPage) => prevPage - 1);
  }

  function goToSpecificPage(pageNumber: number) {
    if (pageNumber >= 1 && pageNumber <= totalPages) setCurrentPage(pageNumber);
  }

  function handleSearch(next: DoctorSearchFilters) {
    setFilters(next);
    setCurrentPage(1);
  }

  return (
    <main className="relative flex-1 bg-[#fbfffd]">
      <section className="bg-[#e9f1ff] px-6 pb-22 pt-16 md:px-12">
        <div className="mx-auto max-w-275">
          <div className="text-xs font-semibold tracking-[0.12em] text-[#3d5a99]">
            FIND A DOCTOR
          </div>

          <h1 className="mb-3.5 mt-3 max-w-170 text-[40px] font-extrabold leading-[1.1] tracking-tight md:text-5xl">
            Find the Right <span className="text-[#2563eb]">Doctor</span> Near
            You
          </h1>

          <p className="max-w-140 text-base leading-relaxed text-ink-soft">
            Search by name, speciality or city and book your appointment in just
            a few steps. No phone calls, no waiting lines.
          </p>
        </div>
      </section>

      <section className="-mt-12 px-6 md:px-5">
        <SearchBarPatient filters={filters} onSearch={handleSearch} />
      </section>

      <section className="mt-16 px-6 pb-18 pt-10 md:px-12">
        <div className="mx-auto flex max-w-275 flex-col gap-7">
          {status === "error" && (
            <p role="alert">Could not load doctors. Please try again.</p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-soft">
              {pagination ? `${pagination.total} doctor${pagination.total === 1 ? "" : "s"} found` : ""}
            </p>
            <label className="flex items-center gap-2 text-sm font-medium text-[#3d5a99]">
              Sort by
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as DoctorSort);
                  setCurrentPage(1);
                }}
                className="h-10 rounded-xl border border-brand-line bg-white px-3 text-sm text-foreground"
              >
                {DOCTOR_SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div
            className={`flex flex-col gap-3.5 transition-opacity ${
              isLoading ? "opacity-60" : ""
            }`}
          >
            {doctors.map((doctor) => (
              <DoctorRow key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
        {totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="mx-auto mt-10 flex max-w-275 flex-wrap items-center justify-center gap-2 sm:mt-20"
          >
            <button
              type="button"
              onClick={goToPrevPage}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className={`${pageBtn} ${pageBtnIdle}`}
            >
              <span aria-hidden="true">‹</span>
              <span className="hidden sm:inline">Previous</span>
            </button>

            <span
              className="px-3 text-sm font-semibold text-ink-soft sm:hidden"
              aria-live="polite"
            >
              Page {currentPage} of {totalPages}
            </span>

            <div className="hidden flex-wrap items-center justify-center gap-2 sm:flex">
              {getPageItems(currentPage, totalPages).map((item, index) =>
                item === "…" ? (
                  <span
                    key={`gap-${index}`}
                    className="px-1 text-ink-muted"
                    aria-hidden="true"
                  >
                    …
                  </span>
                ) : (
          <button
            type="button"
            key={item}
            onClick={() => goToSpecificPage(item)}
            aria-label={`Page ${item}`}
            aria-current={item === currentPage ? "page" : undefined}
            className={`${pageBtn} ${item === currentPage ? pageBtnActive : pageBtnIdle}`}
          >
            {item}
          </button>
                ),
              )}
            </div>

            <button
              type="button"
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className={`${pageBtn} ${pageBtnIdle}`}
            >
              <span className="hidden sm:inline">Next</span>
              <span aria-hidden="true">›</span>
            </button>
          </nav>
        )}
      </section>
    </main>
  );
}

export default MainSearch;
