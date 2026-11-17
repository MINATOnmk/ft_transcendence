export interface Doctor {
  id: string;
  user_id:string;
  clinic_id:string;
  name: string;
  speciality: string;
  city: string;
  photoUrl?: string
  languages: string[];
  education: string[];
  services: string[];
  phone?: string | null;
  isActive?: boolean;
  experienceYears?: string;
  nextAvailable?: string | null;
}

export interface DoctorSearchFilters{
    name: string;
    speciality: string;
    city: string;
}