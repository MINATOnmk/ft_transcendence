export interface Doctor {
  id: string;
  name: string;
  speciality: string;
  city: string;
  nextAvailable?: string | null;
}

export interface DoctorSearchFilters{
    name: string;
    speciality: string;
    city: string;
}