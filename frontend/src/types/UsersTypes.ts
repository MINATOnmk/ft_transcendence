import type { User } from "./auth";

enum register_status {
  PENDING = "pending_registration",
  FINISH = "finish_registration",
}

enum Gender {
  MALE = "male",
  FEMALE = "female",
}

enum clinicStatus {
  ACTIVE = "active",
  CLOSED = "closed",
}

export interface CitiesTypes {
  id: string;
  clinics: ClinicType[];
  name: string;
  region: string;
  created_at: Date;
  updated_at: Date;
}

export interface SpecialtiesType {
  id: string;
  name: string;
  doctors: DoctorType[];
  clinics: ClinicType[];
}

export interface ClinicType {
  id: string;
  clinic_Admin_id: string;
  created_by: ClinicAdminType;
//   working_hours: WorkingHourClinic[];
//   working_hours_employee: WorkingHourEmployee[];
  doctors: DoctorType[];
  receptions: ReceptionType[];
  specialties: SpecialtiesType[];
  name: string;
  description: string;
  logo_url: string;
  phone: string;
  city_id: string;
  city: CitiesTypes;
  address: string;
  latitude: number;
  longitude: number;
  website: string;
  status: clinicStatus;
  created_at: Date;
  updated_at: Date;
}

export interface DoctorType {
  id: string;
  user_id: string;
  user: User;
  specialty_id: string;
  specialty: SpecialtiesType;
  clinic_id: string;
  clinic?: ClinicType;
  first_name: string;
  last_name: string;
  phone: string;
  cin: string;
  bio: string;
  photo_url: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface ReceptionType {
  id: string;
  user_id: string;
  user: User;
  clinic_id: string;
  clinic: ClinicType;
  first_name: string;
  last_name: string;
  phone: string;
  cin: string;
  photo_url: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface PatientType {
  id: string;
  user_id: string;
  user: User;
//   medicalProfile: MedicalEntity;
  firstName: string;
  lastName: string;
  phone: string | null;
  cin: string | null;
  dateOfBirth: string | null;
  gender: Gender | null;
  address: string | null;
  emergencyContactPhone: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ClinicAdminType {
  id: string;
  user_id: string;
  user: User;
  clinics?: ClinicAdminType;
  first_name: string;
  last_name: string;
  phone: string;
  cin: string;
  photo_url: string;
  status: register_status;
  created_at: Date;
  updated_at: Date;
}

export interface SuperUserType {
  id: string;
  user: User;
  firstName: string;
  lastName: string;
  createdAt: Date;
  updatedAt: Date;
}


