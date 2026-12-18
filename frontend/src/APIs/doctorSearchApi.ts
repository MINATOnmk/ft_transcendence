import api from "./api";

export const DOCTOR_SORT_OPTIONS = [
  { value: "name_asc", label: "Name (A–Z)" },
  { value: "name_desc", label: "Name (Z–A)" },
  { value: "city", label: "City" },
  { value: "newest", label: "Newest doctors" },
] as const;
export type DoctorSort = (typeof DOCTOR_SORT_OPTIONS)[number]["value"];

export interface DoctorSearchParams {
  sort?: DoctorSort;
  name?: string;
  speciality?: string;
  city?: string;
  page?: number;
  limit?: number;
}

export interface DoctorSearchOptions {
  cities: string[];
  specialities: string[];
}

export type ApiDoctor = {
  id: string;
  user_id:string;
  clinic_id:string;
  name?: string;
  first_name?: string;
  last_name?: string;
  speciality?: string;
  specialty?: {
    name?: string;
  } | null;
  languages?: string[];
  language?: string | string[];
  about?: string;
  bio?: string;
  photo_url?: string;
  experienceYears?: string;
  education?: string | string[];
  services?: string[];
  city?: string;
  clinic?: {
    address?: string;
    city?: string | {
      name?: string;
    };
  } | null;
  photoUrl?: string
  nextAvailable?: string | null;
  phone?: string | null;
  is_active?: boolean;
};

export type Pagination = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type SearchResponse = {
  success: boolean;
  data: ApiDoctor[];
  pagination: Pagination;
  timestamp: string;
};

export const searchDoctors = async (
  filters: DoctorSearchParams,
  signal?: AbortSignal,
): Promise<SearchResponse> => {
  const response = await api.get<SearchResponse>("/clinic-search/doctors", {
    params: {
      ...(filters.name?.trim() ? { name: filters.name.trim() } : {}),
      ...(filters.speciality?.trim()
        ? { speciality: filters.speciality.trim() }
        : {}),
      ...(filters.city?.trim() ? { city: filters.city.trim() } : {}),
      sort: filters.sort ?? "name_asc",
      page: filters.page ?? 1,
      limit: filters.limit ?? 10,
    },
    signal,
  });

  return {
    ...response.data,
    data: response.data.data.map(normalizeDoctor),
  };
};

export interface DoctorSearchOptions {
  cities: string[];
  specialities: string[];
}

interface CityResponse {
  name: string;
}

interface SpecialtyResponse {
  name: string;
}

interface ApiListResponse<T> {
  data: T[];
}

export const getDoctorSearchOptions =
  async (): Promise<DoctorSearchOptions> => {
    const [citiesResponse, specialitiesResponse] = await Promise.all([
      api.get<ApiListResponse<CityResponse>>("/cities"),
      api.get<ApiListResponse<SpecialtyResponse>>(
        "/specialties",
      ),
    ]);

    return {
      cities: citiesResponse.data.data.map(
        (city: CityResponse): string => city.name,
      ),
      specialities: specialitiesResponse.data.data.map(
        (speciality: SpecialtyResponse): string => speciality.name,
      ),
    };
  };




type DoctorProfileResponse = {
  data: ApiDoctor;
  timestamp: string;
  success: boolean;
};

function parseLanguages(language?: string | string[]): string[] {
  if (Array.isArray(language)) return language;

  return language
    ?.split("|")
    .map((item) => item.trim())
    .filter(Boolean) ?? [];
}

function parseValues(value?: string | string[]): string[] {
  if (Array.isArray(value)) return value.filter(Boolean);

  return value
    ?.split("|")
    .map((item) => item.trim())
    .filter(Boolean) ?? [];
}

function normalizeDoctor(doctor: ApiDoctor): ApiDoctor {
  return {
    ...doctor,
    languages: doctor.languages?.length
      ? doctor.languages
      : parseLanguages(doctor.language),
    education: parseValues(doctor.education),
  };
}

export const getProfileDoctor = async (
  id: string,
  signal?: AbortSignal,
): Promise<ApiDoctor> => {
  const response = await api.get<DoctorProfileResponse>(
    `/doctor/Profile/${encodeURIComponent(id)}`,
    { signal },
  );
  const doctor = response.data.data;

  return normalizeDoctor(doctor);
};
