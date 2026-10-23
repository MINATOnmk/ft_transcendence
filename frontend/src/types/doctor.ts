export interface Doctor {
  id: string;
  name: string;
  speciality: string;
  city: string;
  languages: string[];
  education: string[];
  services: string[];
  experienceYears?: string;
  nextAvailable?: string | null;
}

export interface DoctorSearchFilters{
    name: string;
    speciality: string;
    city: string;
}