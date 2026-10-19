export const SPECIALITIES = [
  'Cardiology',
  'Dermatology',
  'Pediatrics',
  'Neurology',
  'General Practice',
  'Dentistry',
  'Gynecology',
  'Orthopedics',
  'Ophthalmology',
] as const;

export const CITIES = ['Casablanca', 'Rabat', 'Marrakech', 'Khouribga', 'Fes', 'Tangier'] as const;

export type Speciality = (typeof SPECIALITIES)[number];
export type City = (typeof CITIES)[number];

/** Shape returned by GET /doctors (the NestJS DoctorDto should match this). */
export interface Doctor {
  id: string | number;
  name: string;
  speciality: string;
  city: string;
  /** ISO date-time of the next free slot, or null if fully booked. */
  nextAvailable: string | null;
}

/** Query accepted by GET /doctors. Every field is optional. */
export interface DoctorQuery {
  name?: string;
  speciality?: Speciality | '';
  city?: City | '';
}
