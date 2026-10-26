import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import DoctorProfile, { type DoctorProfileData } from './DoctorProfile.tsx'
import { searchDoctors } from '@/APIs/doctorSearchApi'

function DoctorProfilePage() {
  const { id } = useParams()
  const [doctor, setDoctor] = useState<DoctorProfileData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    async function loadDoctor() {
      if (!id) {
        setIsLoading(false)
        return
      }

      try {
        const response = await searchDoctors({}, controller.signal)
        const matchingDoctor = response.data.find((candidate) => candidate.id === id)

        setDoctor(
          matchingDoctor
            ? {
                id: matchingDoctor.id,
                name: matchingDoctor.name,
                speciality: matchingDoctor.specialty,
                city: matchingDoctor.clinic?.city ?? matchingDoctor.city,
                languages: matchingDoctor.languages,
                education: matchingDoctor.education,
                services: matchingDoctor.services,
                experienceYears: matchingDoctor.experienceYears,
                nextAvailable: matchingDoctor.nextAvailable,
                about: matchingDoctor.about,
              }
            : null,
        )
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