import type { City, Speciality } from '@/types/doctor'

type DoctorProfileData = {
  id: string
  name: string
  speciality: Speciality
  city: City
  experienceYears?: number
  nextAvailable: string
  about?: string
  languages?: string[]
  education?: { degree: string; school: string; year: string }[]
  services?: string[]
}

export const MOCK_DOCTORS: DoctorProfileData[] = [
  {
    id: '1',
    name: 'Dr. Sara El Amrani',
    speciality: 'Cardiology',
    city: 'Casablanca',
    experienceYears: 12,
    nextAvailable: '2026-10-20T09:30:00',
    about:
      'Cardiologist with 12 years of experience in preventive cardiology and heart failure follow-up. Dr. El Amrani focuses on clear explanations and long-term care plans that fit your daily life.',
    languages: ['Arabic', 'French', 'English'],
    education: [
      { degree: 'Doctorate in Medicine', school: 'Faculty of Medicine, Casablanca', year: '2009' },
      { degree: 'Specialisation in Cardiology', school: 'CHU Ibn Rochd', year: '2014' },
    ],
    services: ['ECG', 'Echocardiography', 'Blood pressure follow-up', 'Heart check-up', 'Stress test'],
  },
  {
    id: '2',
    name: 'Dr. Youssef Benali',
    speciality: 'Dentistry',
    city: 'Rabat',
    experienceYears: 8,
    nextAvailable: '2026-10-21T14:00:00',
    about: 'Dentist focused on family care, whitening and painless treatments.',
    languages: ['Arabic', 'French'],
    education: [{ degree: 'Doctorate in Dental Surgery', school: 'Faculty of Dentistry, Rabat', year: '2016' }],
    services: ['Check-up', 'Teeth whitening', 'Fillings', 'Root canal'],
  },
  {
    id: '3',
    name: 'Dr. Salma Idrissi',
    speciality: 'Pediatrics',
    city: 'Marrakech',
    experienceYears: 15,
    nextAvailable: '2026-10-20T11:00:00',
    about: 'Pediatrician caring for babies, children and teenagers.',
    languages: ['Arabic', 'French', 'English', 'Spanish'],
    services: ['Vaccinations', 'Growth follow-up', 'Newborn check-up'],
  },
  {
    // a doctor with almost no data, to test the empty states
    id: '4',
    name: 'Dr. Karim Alaoui',
    speciality: 'Neurology',
    city: 'Casablanca',
    nextAvailable: '2026-10-22T10:00:00',
  },
]