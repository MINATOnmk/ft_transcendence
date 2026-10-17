import { CITIES, SPECIALITIES, type DoctorQuery } from '@/types/doctor';

interface Props {
  filters: Required<DoctorQuery>;
  onChange: (key: keyof DoctorQuery, value: string) => void;
}

const field = 'flex min-w-0 flex-1 basis-60 items-center gap-3 rounded-2xl px-4 py-2.5';
const label = 'text-xs font-bold text-ink-soft';
const control = 'w-full border-0 bg-transparent py-1 text-[15px] font-medium text-ink';


function SearchBarPatient({ filters, onChange }: Props){
    return (
        <form
      role="search"
      aria-label="Search for a doctor"
      onSubmit={(e) => e.preventDefault()}
      className="mx-auto flex max-w-275 flex-wrap items-stretch gap-2 rounded-[22px] border border-[#e3eaf6] bg-white p-3 shadow-[0_16px_44px_rgba(26,108,255,0.12)]"
    >
      <div className={field}>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <label htmlFor="docname" className={label}>Doctor name</label>
            <input
                id="docname"
                type="text"
                autoComplete="off"
                placeholder="Search by name"
                value={filters.name}
                onChange={(e) => onChange('name', e.target.value)}
                className={control}
            />
            </div>
        </div>

        <div className={field}>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <label htmlFor="spec" className={label}>Speciality</label>
            <select id="spec" value={filters.speciality} onChange={(e) => onChange('speciality', e.target.value)} className={`${control} cursor-pointer`}>
                <option value="">All specialities</option>
                {SPECIALITIES.map((speciality) => <option key={speciality} value={speciality}>{speciality}</option>)}
            </select>
            </div>
        </div>

        <div className={field}>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <label htmlFor="city" className={label}>City</label>
            <select id="city" value={filters.city} onChange={(e) => onChange('city', e.target.value)} className={`${control} cursor-pointer`}>
                <option value="">All cities</option>
                {CITIES.map((city) => <option key={city} value={city}>{city}</option>)}
            </select>
            </div>
        </div>

        <button
            type="submit"
            className="shrink-0 self-stretch cursor-pointer rounded-2xl bg-brand px-10 text-[15px] font-bold text-white transition hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
            Search
        </button>
        
    </form>
    )
}
export default SearchBarPatient