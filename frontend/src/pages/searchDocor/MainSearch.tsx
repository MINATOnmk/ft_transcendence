import SearchBarPatient from "@/components/layouts/SearchBarPatient"
import { useEffect, useState } from "react"
import { DoctorRow } from "@/components/layouts/DoctorRow"
import type { Doctor, DoctorSearchFilters } from "@/types/doctor"
import { searchDoctors } from "@/APIs/doctorSearchApi"


type ApiDoctor = {
  id: string;
  name?: string;
  first_name?: string;
  last_name?: string;
  specialty?: string;
  speciality?: string;
languages?: string[];
language?: string[];
experienceYears?: string;
  education: string[];
  services: string[];
  city?: string;
  clinic?: {
	city?: string;
  } | null;
  nextAvailable?: string | null;
};


function useDoctorSearch(query: DoctorSearchFilters) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
const { name, speciality, city } = query;

  useEffect(() => {
	const controller = new AbortController();

	async function fetchDoctors() {
	  setStatus("loading");

	  try {
		const data = await searchDoctors({ name, specialty: speciality, city }, controller.signal);
		const apiDoctors: ApiDoctor[] = data;

		const mappedDoctors: Doctor[] = apiDoctors.map((doctor) => ({
		  id: doctor.id,
		  name:
			doctor.name ??
			`${doctor.first_name ?? ""} ${doctor.last_name ?? ""}`.trim(),
		  speciality: doctor.specialty ?? doctor.speciality ?? "",
		  languages: doctor.languages ?? doctor.language ?? [],
		  education: doctor.education,
		  services: doctor.services,
		  city: doctor.clinic?.city ?? doctor.city ?? "",
		  nextAvailable: doctor.nextAvailable ?? null,
		  experienceYears: doctor.experienceYears,
			
		}));

		setDoctors(mappedDoctors);
		setStatus("success");
	  } catch (error) {
		if (controller.signal.aborted) return;

		console.error("Failed to fetch doctors:", error);
		setDoctors([]);
		setStatus("error");
	  }
	}

	void fetchDoctors();

	return () => controller.abort();
	  }, [name, speciality, city]);

  return { doctors, status };
}



function MainSearch(){
	const [filters, setFilters] = useState<DoctorSearchFilters>({
	  name: '',
	  speciality: '',
	  city: '',})


	const result = useDoctorSearch(filters);
	const count = result.doctors.length;
	const isLoading = result.status === 'loading';

	return (
		<main className="relaive flex-1 bg-[#fbfffd]">
			<section className="bg-[#e9f1ff] px-6 pb-22 pt-16 md:px-12">
				<div className="mx-auto max-w-275">
					<div className="text-xs font-semibold tracking-[0.12em] text-[#3d5a99]">
						FIND A DOCTOR
					</div>

					<h1 className="mb-3.5 mt-3 max-w-170 text-[40px] font-extrabold leading-[1.1] tracking-tight md:text-5xl">
						Find the Right{" "}
						<span className="text-[#2563eb]">Doctor</span> Near You
					</h1>

					<p className="max-w-140 text-base leading-relaxed text-ink-soft">
						Search by name, speciality or city and book your appointment
						in just a few steps. No phone calls, no waiting lines.
					</p>
				</div>
			</section>

			<section className="-m-12">
				<SearchBarPatient filters={filters} onSearch={setFilters} />
			</section>

			<section className="mt-16 px-6 pb-18 pt-10 md:px-12">
				<div className="mx-auto flex max-w-275 flex-col gap-7">
					<div className="my-4 flex flex-wrap items-baseline justify-between gap-3">
						<h2 className="m-0 text-[30px] font-extrabold tracking-tight">
							{isLoading
							? "Loading doctors..."
							: `${count} ${count === 1 ? "doctor" : "doctors"}`} <span className="text-[#2563eb]">available</span>
						</h2>
					</div>

					{result.status === "error" && (
						<p role="alert">
							Could not load doctors. Please try again.
						</p>
					)}

					{result.status === "success" && count === 0 && (
						<p>No doctors found. Try different search filters.</p>
					)}

					<div
					className={`flex flex-col gap-3.5 transition-opacity ${
					isLoading ? "opacity-60" : ""
					}`}
					>
						{result.doctors.map((doctor) => (
							<DoctorRow key={doctor.id} doctor={doctor} />
						))}
					</div>
				</div>
			</section>
		</main>
	)
}

export default MainSearch
