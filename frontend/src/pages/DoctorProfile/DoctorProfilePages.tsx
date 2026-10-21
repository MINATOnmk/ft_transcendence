import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import DoctorProfile from './DocktorProfile.tsx'
import { searchDoctors } from '@/APIs/doctorSearchApi'
import type { Doctor } from '@/types/doctor'

function DoctorProfilePage() {
  const { id } = useParams()
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    async function loadDoctor() {
      if (!id) {
        setIsLoading(false)
        return
      }

      try {
        const doctors = await searchDoctors({}, controller.signal)
        const matchingDoctor = (doctors as Doctor[]).find((candidate) => candidate.id === id)
        setDoctor(matchingDoctor ?? null)
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error('Failed to load doctor profile:', error)
          setDoctor(null)
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    void loadDoctor()

    return () => controller.abort()
  }, [id])

  if (isLoading) {
    return <div className="mx-auto max-w-275 px-6 py-16 text-center">Loading doctor profile...</div>
  }

  if (!doctor) {
    return (
      <div className="mx-auto max-w-275 px-6 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-ink">Doctor not found</h1>
        <Link to="/search" className="mt-4 inline-block font-semibold text-brand underline">
          Back to all doctors
        </Link>
      </div>
    )
  }

  return <DoctorProfile doctor={doctor} />
}

export default DoctorProfilePage