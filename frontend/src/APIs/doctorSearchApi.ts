import { api } from "./api";

export interface DoctorSearchParams {
  name?: string;
  specialty?: string;
  city?: string;
}

export const searchDoctors = async (
  filters: DoctorSearchParams,
  signal?: AbortSignal,
) => {
  const response = await api.get("/clinic-search/doctors", {
    params: {
      name: filters.name?.trim() || undefined,
      specialty: filters.specialty?.trim() || undefined,
      city: filters.city?.trim() || undefined,
    },
    signal,
  });

  return response.data;
};