import { Link, useParams } from 'react-router-dom'
import DoctorProfile from './DocktorProfile.tsx'
import { MOCK_DOCTORS } from '@/mocks/doctors'

function DoctorProfilePage() {
  const { id } = useParams()
  const doctor = MOCK_DOCTORS.find((d) => d.id === id)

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

  return <DoctorProfile doctor={{ ...doctor, id: Number(doctor.id) }} />
}

export default DoctorProfilePage