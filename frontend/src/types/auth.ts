import React from "react";
import type {
  ClinicAdminType,
  DoctorType,
  PatientType,
  ReceptionType,
  SuperUserType,
  UserRole,
} from "./UsersTypes";

export interface User {
  id?: string;
  userId?: string;
  email: string;
  role: UserRole;
  // Add other fields your backend returns.
  twoFactorEnabled: boolean;
  pinnedContacts: string[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// must edit this
export interface RegisterCredentials {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
}

export interface ResetPasswordCredentials {
  token: string;
  newPassword: string;
}

export interface TwoFactorResponse {
  requires2FA: true;
  tempToken: string;
}

export interface AuthResponse {
  msg: string;
  user: User;
}

export interface AuthContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  profile:
    | DoctorType
    | ClinicAdminType
    | ReceptionType
    | PatientType
    | SuperUserType
    | null;
  setProfile: React.Dispatch<
    React.SetStateAction<
      | DoctorType
      | ClinicAdminType
      | ReceptionType
      | PatientType
      | SuperUserType
      | null
    >
  >;
  loading: boolean;

  login: (credentials: LoginCredentials) => Promise<void | TwoFactorResponse>;

  register: (credentials: RegisterCredentials) => Promise<void>;
  // register : (credentials : any) => Promise<void>;

  logout: () => Promise<void>;

  verifyTwoFactor: (code: string, tempToken: string) => Promise<void>;

  forgotPassword: (email: string) => Promise<void>;

  resetPassword: (credentials: ResetPasswordCredentials) => Promise<void>;
}
