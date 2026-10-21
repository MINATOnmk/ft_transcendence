import type { Doctor, DoctorQuery } from '@/types/doctor';
import type { DoctorsApi } from '@/APIs/doctorsApi';

/** Builds an ISO date-time relative to now, so "next available" always looks fresh. */
function slot(daysFromNow: number, hour: number, minute = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

const DOCTORS: Doctor[] = [
  { id: 1, name: 'Dr. Youssef Benali', speciality: 'Cardiology', city: 'Casablanca', nextAvailable: slot(1, 10) },
  { id: 2, name: 'Dr. Salma El Idrissi', speciality: 'Dermatology', city: 'Rabat', nextAvailable: slot(0, 16, 30) },
  { id: 3, name: 'Dr. Karim Alaoui', speciality: 'Pediatrics', city: 'Marrakech', nextAvailable: slot(1, 9, 15) },
  { id: 4, name: 'Dr. Nadia Tazi', speciality: 'General Practice', city: 'Khouribga', nextAvailable: slot(0, 14) },
  { id: 5, name: 'Dr. Omar Berrada', speciality: 'Dentistry', city: 'Casablanca', nextAvailable: slot(3, 11) },
  { id: 6, name: 'Dr. Imane Chraibi', speciality: 'Gynecology', city: 'Fes', nextAvailable: slot(1, 15, 45) },
  { id: 7, name: 'Dr. Hamza Lahlou', speciality: 'Orthopedics', city: 'Tangier', nextAvailable: slot(5, 10, 30) },
  { id: 8, name: 'Dr. Layla Benkirane', speciality: 'Ophthalmology', city: 'Rabat', nextAvailable: slot(0, 17, 15) },
  { id: 9, name: 'Dr. Reda Fassi', speciality: 'General Practice', city: 'Casablanca', nextAvailable: slot(1, 8, 45) },
  { id: 10, name: 'Dr. Ali Garouj', speciality: 'Cardiology', city: 'Casablanca', nextAvailable: slot(1, 8, 45) },
];

const delay = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      clearTimeout(t);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });

export const mockDoctorsApi: DoctorsApi = {
  async search(query: DoctorQuery, signal) {
    await delay(350, signal); // feels like a real request
    const q = (query.name ?? '').trim().toLowerCase();
    return DOCTORS.filter(
      (d) =>
        (!q || d.name.toLowerCase().includes(q)) &&
        (!query.speciality || d.speciality === query.speciality) &&
        (!query.city || d.city === query.city),
    );
  },
  async getById(id, signal) {
    await delay(200, signal);
    return DOCTORS.find((d) => d.id === id) ?? null;
  },
};
