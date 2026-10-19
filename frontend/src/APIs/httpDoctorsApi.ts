import type { Doctor, DoctorQuery } from '@/types/doctor';
import type { DoctorsApi } from '@/APIs/doctorsApi';

const BASE = 'http://localhost:3000';

type BackendDoctor = {
  id: string;
  first_name: string;
  last_name: string;
  specialty_id: string;
  clinic_id: string;
};

type BackendResponse<T> = {
  success: boolean;
  data: T;
};

function mapDoctor(doctor: BackendDoctor): Doctor {
  return {
    id: doctor.id,
    name: `Dr. ${doctor.first_name} ${doctor.last_name}`,
    speciality: doctor.specialty_id,
    city: doctor.clinic_id,
    nextAvailable: null,
  };
}

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { signal, headers: { Accept: 'application/json' } });
  if (res.status === 404) return null as T;
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return (await res.json()) as T;
}

/** Talks to the NestJS API. Endpoints are described in docs/API.md. */
export const httpDoctorsApi: DoctorsApi = {
  search(query: DoctorQuery, signal) {
    const params = new URLSearchParams();
    if (query.name?.trim()) params.set('name', query.name.trim());
    if (query.speciality) params.set('speciality', query.speciality);
    if (query.city) params.set('city', query.city);
    const qs = params.toString();
    return request<BackendResponse<BackendDoctor[]>>(`/doctor${qs ? `?${qs}` : ''}`, signal)
      .then((response) => response.data.map(mapDoctor));
  },
  getById(id, signal) {
    return request<BackendResponse<BackendDoctor>>(`/doctor/${id}`, signal)
      .then((response) => mapDoctor(response.data));
  },
};
