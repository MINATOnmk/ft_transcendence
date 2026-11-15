import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import DoctorProfile, { type DoctorProfileData } from './DoctorProfile.tsx'
import { getProfileDoctor } from '@/APIs/doctorSearchApi'
import { useDoctorPaths } from '@/hooks/useDoctorPaths'

function DoctorProfilePage() {
  const searchPath = useDoctorPaths().search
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
        const matchingDoctor = await getProfileDoctor(id, controller.signal)

        setDoctor(
          {
            id: matchingDoctor.id,
            user_id: matchingDoctor.user_id,
            clinic_id:matchingDoctor.clinic_id,
            name:
              matchingDoctor.name ??
              `${matchingDoctor.first_name ?? ''} ${matchingDoctor.last_name ?? ''}`.trim(),
            speciality:
              matchingDoctor.speciality ??
              matchingDoctor.specialty?.name ??
              '',
            city:
              typeof matchingDoctor.clinic?.city === 'string'
                ? matchingDoctor.clinic.city
                : (matchingDoctor.clinic?.city?.name ?? matchingDoctor.city ?? ''),
            languages: matchingDoctor.languages ?? [],
            education: Array.isArray(matchingDoctor.education)
              ? matchingDoctor.education
              : matchingDoctor.education
                ? [matchingDoctor.education]
                : [],
            services: matchingDoctor.services ?? [],
            experienceYears: matchingDoctor.experienceYears,
            about: matchingDoctor.about ?? matchingDoctor.bio,
            photoUrl: matchingDoctor.photo_url,
            phone: matchingDoctor.phone ?? undefined,
            isActive: matchingDoctor.is_active,
          },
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
        <Link to={searchPath} className="mt-4 inline-block font-semibold text-brand underline">
          Back to all doctors
        </Link>
      </div>
    )
  }

  return <DoctorProfile doctor={doctor} />
}

export default DoctorProfilePage