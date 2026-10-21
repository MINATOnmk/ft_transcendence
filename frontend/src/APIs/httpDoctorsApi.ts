import type { Doctor, DoctorQuery } from '@/types/doctor';
import type { DoctorsApi } from '@/APIs/doctorsApi';

const BASE = import.meta.env.VITE_API_URL ?? '/api';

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
    return request<Doctor[]>(`/doctors${qs ? `?${qs}` : ''}`, signal);
  },
  getById(id, signal) {
    return request<Doctor | null>(`/doctors/${id}`, signal);
  },
};
