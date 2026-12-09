
import { useEffect, useState, type FormEvent } from "react";
import type { DoctorSearchFilters } from "@/types/doctor";
import { getDoctorSearchOptions, type DoctorSearchOptions } from "@/APIs/doctorSearchApi";

interface Props {
  filters: DoctorSearchFilters;
  onSearch: (filters: DoctorSearchFilters) => void;
}

const field   = "flex min-w-0 flex-1 basis-60 items-center gap-3 rounded-2xl px-4 py-2.5";
const label   = "text-xs font-bold text-ink-soft";
const control =" w-full border-0 bg-transparent py-1 text-[15px] font-medium text-ink";

function SearchBarPatient({ filters, onSearch }: Props) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const data = new FormData(e.currentTarget);

    onSearch({
      name: String(data.get("name") ?? "").trim(),
      speciality: String(data.get("speciality") ?? "").trim(),
      city: String(data.get("city") ?? "").trim(),
    });
  };

  const [options, setOptions] = useState<DoctorSearchOptions>({
    specialities: [],
    cities: []
  })

  useEffect(() => {
    getDoctorSearchOptions()
      .then(setOptions)
      .catch(() => {
        // keep the default (empty) options if they cannot be loaded
      });
  }, []);

  return (
    <form
      key={`${filters.name}|${filters.speciality}|${filters.city}`}
      role="search"
      aria-label="Search for a doctor"
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-275 flex-wrap items-stretch gap-2 rounded-[22px] border border-[#e3eaf6] bg-white p-3 shadow-[0_16px_44px_rgba(50,108,255,0.12)]"
    >
      <div className={field}>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <label htmlFor="docname" className={label}>
            Doctor name
          </label>
          <input
            id="docname"
            name="name"
            placeholder="Search by name"
            defaultValue={filters.name}
            className={control}
          />
        </div>
      </div>

      <div className={field}>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <label htmlFor="spec" className={label}>
            Speciality
          </label>
          <select
            id="spec"
            name="speciality"
            defaultValue={filters.speciality}
            className={control}
          >
            <option value="">All specialties</option>
            {options.specialities.map((speciality) =>(
              <option key={speciality} value={speciality}>
                {speciality}
              </option>
            ))}
          </select>

        </div>
      </div>

      <div className={field}>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <label htmlFor="city" className={label}>
            City
          </label>
          <select
            id="city"
            name="city"
            defaultValue={filters.city}
            className={control}
          >
            <option value="">All cities</option>
            {options.cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="shrink-0 self-stretch cursor-pointer rounded-2xl bg-brand px-10 text-[15px] font-bold text-white transition hover:bg-brand/90" >
        Search
      </button>
    </form>
  );
}

export default SearchBarPatient;
