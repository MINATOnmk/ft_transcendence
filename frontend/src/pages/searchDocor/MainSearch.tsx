import SearchBarPatient from "@/components/layouts/SearchBarPatient"
import { useState } from "react"
import type { ComponentProps } from "react"
import type { DoctorQuery } from '@/types/doctor'
import SpecialityChips from "@/components/layouts/SpecialityChips"


function MainSearch(){
    const [filters, setFilters] = useState<Required<DoctorQuery>>({
      name: '',
      speciality: '',
      city: '',})
    
    const setFilter = (key: keyof DoctorQuery, value: string) =>
      setFilters((prev) => ({ ...prev, [key]: value }))

    // const result = useDoctorSearch({ ...filters, name: debouncedName }, retryKey);
    // const count = result.doctors.length;
    // const isLoading = result.status === 'loading';

    return (
        <main className="flex-1 bg-[#fbfffd]">
            <section className="bg-[#e9f1ff] px-6 pb-22 pt-16 md:px-12">
                <div className="mx-auto max-w-275">
                    <div className="text-xs font-semibold tracking-[0.12em] text-[#3d5a99]">FIND A DOCTOR</div>
                    <h1 className="mb-3.5 mt-3 max-w-170 text-[40px] font-extrabold leading-[1.1] tracking-tight md:text-5xl">
                        Find the Right <span className="text-[#2563eb]">Doctor</span> Near You
                    </h1>
                    <p className="max-w-140 text-base leading-relaxed text-ink-soft">
                        Search by name, speciality or city and book your appointment in just a few steps. No phone calls, no waiting lines.
                    </p>
                </div>
            </section>

            <section>
                <SearchBarPatient
                    filters={{} as ComponentProps<typeof SearchBarPatient>["filters"]}
                    onChange={() => undefined}
                />
            </section>

           <section className="px-6 pb-18 pt-10 md:px-12">
                <div className="mx-auto flex max-w-275 flex-col gap-7">
                    <SpecialityChips
                        selected={filters.speciality}
                        onSelect={(s) => setFilter('speciality', s)}
                    />
                    {/* the doctors list goes here next */}
                </div>


                <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h2 className="m-0 text-[28px] font-extrabold tracking-tight" aria-live="polite">
                        {isLoading && count === 0 ? 'Loading doctors…' : (
                            <>
                            <span>{count}</span> {count === 1 ? 'doctor' : 'doctors'} <span className="text-brand">available</span>
                            </>
                        )}
                    </h2>
                    {hasFilters && (
                    <button type="button" onClick={reset} className="rounded-[10px] border border-brand-line bg-white px-[18px] py-2.5 text-sm font-semibold text-brand hover:bg-brand-soft">
                        Clear filters
                    </button>
                    )}
                </div>


            </section>
        </main>
    )
}

export default MainSearch