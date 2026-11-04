import { api } from "./api";



export interface DoctorSearchParams {
  name?: string;
  specialty?: string;
  city?: string;
}

export interface DoctorSearchOptions {
  cities: string[];
  specialities: string[];
}

//  Original API implementation kept here for easy restoration.




  export interface DoctorSearchParams {
  name?: string;
  speciality?: string;
  city?: string;
}
export type ApiDoctor = {
  id: string;
  name?: string;
  first_name?: string;
  last_name?: string;
  speciality?: string;
  languages?: string[];
  experienceYears?: string;
  education: string[];
  services: string[];
  city?: string;
  clinic?: {
    city?: string;
  } | null;
  // nextAvailable?: string | null;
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

export const searchDoctors = async (filters: DoctorSearchParams, signal?: AbortSignal) => {
  const response = await api.get("/clinic-search/doctors", {
    params: {
      name: filters.name?.trim() || undefined,
      speciality: filters.speciality?.trim() || undefined,
      city: filters.city?.trim() || undefined,
      page,
      limit,
    },
    signal,
  });

  return response.data;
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
      api.get<ApiListResponse<CityResponse>>("http://localhost:3000/cities"),
      api.get<ApiListResponse<SpecialtyResponse>>("http://localhost:3000/specialties"),
    ]);

    return {
      cities: citiesResponse.data.data.map((city) => city.name),
      specialities: specialitiesResponse.data.data.map(
        (speciality) => speciality.name,
      ),
    };
  };



