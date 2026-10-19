import type { Doctor, DoctorQuery } from '@/types/doctor';

/**
 * The only thing the UI knows about the backend.
 * Mock and HTTP versions implement this, so swapping them changes no component.
 */
export interface DoctorsApi {
  search(query: DoctorQuery, signal?: AbortSignal): Promise<Doctor[]>;
  getById(id: string | number, signal?: AbortSignal): Promise<Doctor | null>;
}
