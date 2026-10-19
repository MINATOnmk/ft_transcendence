import SearchBarPatient from "@/components/layouts/SearchBarPatient"
import { useEffect, useState } from "react"
import { DoctorRow } from "@/components/layouts/DoctorRow"
import type { City, Doctor, DoctorQuery, Speciality } from '@/types/doctor'
import SpecialityChips from "@/components/layouts/SpecialityChips"
import { httpDoctorsApi } from '@/APIs/httpDoctorsApi'


function MainSearch(){
    const [filters, setFilters] = useState<Required<DoctorQuery>>({
      name: '',
      speciality: '',
      city: '',})
    
    const setFilter = (key: keyof DoctorQuery, value: string) =>
      setFilters((prev) => ({ ...prev, [key]: value }))

    const result = useDoctorSearch(filters);
    const count = result.doctors.length;
    const isLoading = result.status === 'loading';

    return (
        <main className="relaive flex-1 bg-[#fbfffd]">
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

            <section className="-m-12">
                <SearchBarPatient filters={filters} onSearch={setFilters} />
            </section>

           <section className="px-6 pb-18 pt-10 md:px-12 mt-16">
                <div className="mx-auto flex max-w-275 flex-col gap-7">
                    <SpecialityChips
                    selected={filters.speciality}
                    onSelect={(s) => setFilter('speciality', s)}
                    />
                    {/* the doctors list goes here next */}

                    <div className="flex flex-wrap items-baseline justify-between gap-3 my-4">
                        <h2 className="m-0 text-[28px] font-extrabold tracking-tight" aria-live="polite">
                            {isLoading && count === 0 ? 'Loading doctors…' : (
                                <>
                                <span>{count}</span> {count === 1 ? 'doctor' : 'doctors'} <span className="text-brand">available</span>
                                </>
                            )}
                        </h2>
                    </div>

                    <div className={`flex flex-col gap-3.5 transition-opacity ${isLoading ? 'opacity-60' : ''}`}>
                        {result.doctors.map((d) => <DoctorRow key={d.id} doctor={d} />)}
                    </div>
                </div>

                

            </section>
        </main>
    )
}

export default MainSearch

function useDoctorSearch(
    query: { name: string; speciality: Speciality | ""; city: City | "" },
) {
    const [doctors, setDoctors] = useState<Doctor[]>([])
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

    useEffect(() => {
        const controller = new AbortController()
        setStatus('loading') 
        httpDoctorsApi.search(query, controller.signal)
            .then((data) => {
                setDoctors(data)
                setStatus('success')
            })
            .catch((error: unknown) => {
                if ((error as { name?: string }).name !== 'AbortError') {
                    setDoctors([])
                    setStatus('error')
                }
            })

        return () => controller.abort()
    }, [query])

    return { doctors, status }
}
