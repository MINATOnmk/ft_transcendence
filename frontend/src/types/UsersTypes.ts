import type { User } from "./auth";

export enum register_status {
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

export enum UserRole {
  PATIENT = "patient",
  DOCTOR = "doctor",
  CLINIC_ADMIN = "clinic_admin",
  SUPER_ADMIN = "super_admin",
  RECEPTION_EMPLOYEE = "reception_employe",
}

export interface CitiesTypes {
  id: string;
  clinics?: ClinicType[];
  name: string;
  region: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface SpecialtiesType {
  id: string;
  name: string;
  doctors?: DoctorType[];
  clinics?: ClinicType[];
}

export interface ClinicType {
  id: string;
  clinic_Admin_id: string;
  created_by: ClinicAdminType;
  working_hours: WorkingHourClinic[];
  working_hours_employee: WorkingHourEmployee[];
  doctors?: DoctorType[];
  receptions?: ReceptionType[];
  specialties?: SpecialtiesType[];
  name: string;
  description: string;
  logo_url: string;
  phone: string;
  city_id: string;
  city?: CitiesTypes;
  address: string;
  latitude: number;
  longitude: number;
  website: string;
  status: clinicStatus;
  created_at: Date;
  updated_at: Date;
}
interface BaseProfile {
  id: string;
  user_id: string;
  user?: User;
  first_name: string;
  last_name: string;
  photo_url: string;
  created_at: string;
  updated_at: string;
}

export interface DoctorType extends BaseProfile {
  specialty_id: string;
  specialty: SpecialtiesType;
  clinic_id: string;
  clinic?: ClinicType | null;
  phone: string;
  cin: string;
  bio: string;
  language: string;
  about: string;
  education: string;
  is_active: boolean;
}

export interface ReceptionType extends BaseProfile {
  clinic_id: string;
  clinic?: ClinicType | null;
  phone: string;
  cin: string;
  is_active: boolean;
}

export interface PatientType extends BaseProfile {
  //   medicalProfile: MedicalEntity;
  phone: string | null;
  cin: string | null;
  dateOfBirth: string | null;
  gender: Gender | null;
  address: string | null;
  emergencyContactPhone: string | null;
  isProfileComplete: boolean;
}

export interface ClinicAdminType extends BaseProfile {
  clinic?: ClinicAdminType | null;
  phone: string;
  cin: string;
  status: register_status;
}

export interface SuperUserType extends BaseProfile {
  idd: string;
}

export enum weekDays {
  MONDAY = "Monday",
  TUESDAY = "Tuesday",
  WEDNESDAY = "Wednesday",
  THURSDAY = "Thursday",
  FRIDAY = "Friday",
  SATURDAY = "Saturday",
  SUNDAY = "Sunday",
}

export interface WorkingHourClinic {
  id?: string;
  clinic_id: string;
  day_of_week: weekDays;
  start_time: string;
  end_time: string;
  is_working: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface WorkingHourEmployee {
  id?: string;
  clinic_id: string;
  user_id: string;
  day_of_week: weekDays;
  start_time: string;
  end_time: string;
  is_working: boolean;
  created_at: Date;
  updated_at: Date;
}
