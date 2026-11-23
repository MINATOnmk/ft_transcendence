import { createContext, useEffect, useState, type ReactNode } from "react";
import { authService } from "../services/authService";
import type {
  User,
  LoginCredentials,
  RegisterCredentials,
  TwoFactorResponse,
  AuthContextType,
  ResetPasswordCredentials,
} from "../types/auth";
import api from "@/APIs/api";
import {
  UserRole,
  type ClinicAdminType,
  type DoctorType,
  type PatientType,
  type ReceptionType,
  type SuperUserType,
} from "@/types/UsersTypes";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null); // null = nobody is logged in
  const [loading, setLoading] = useState(true); // true while we check the session
  const [profile, setProfile] = useState<
    | DoctorType
    | ClinicAdminType
    | ReceptionType
    | PatientType
    | SuperUserType
    | null
  >(null);

  const setProfileData = async (user: User | null) => {
    // console.log("Setting profile data for user:", user);
    if (!user) return null;

    const id = user.id ?? user.userId;
    if (!id) return null;

    try {
      if (user.role === UserRole.DOCTOR) {
        const doctorData = await api
          .get(`/doctor/user/${id}`)
          .then((response) => response.data);
        setProfile(doctorData.data);
      } else if (user.role === UserRole.CLINIC_ADMIN) {
        const clinicAdminData = await api
          .get(`/clinic-admin/user/${id}`)
          .then((response) => response.data);
        setProfile(clinicAdminData.data);
      } else if (user.role === UserRole.RECEPTION_EMPLOYEE) {
        const receptionData = await api
          .get(`/reception/user/${id}`)
          .then((response) => response.data);
        setProfile(receptionData.data);
      } else if (user.role === UserRole.PATIENT) {
        const patientData = await api.get(`/patient/me`).then((response) => {
          console.log(response.data);
          return response.data;
        });
        setProfile((prev) => ({
          ...prev,
          id: patientData.id,
          user_id: id,
          user: user,
          first_name: patientData.firstName,
          last_name: patientData.lastName,
          photo_url: patientData.photo_url,
          phone: patientData.phone,
          cin: patientData.cin,
          dateOfBirth: patientData.dateOfBirth,
          gender: patientData.gender,
          address: patientData.address,
          emergencyContactPhone: patientData.emergencyContactPhone,
          isProfileComplete: patientData.isProfileComplete,
          created_at: patientData.created_at,
          updated_at: patientData.updated_at,
        }));
      } else if (user.role === UserRole.SUPER_ADMIN) {
        const superAdminData = await api
          .get(`/super-admin/user/${id}`)
          .then((response) => response.data);
        setProfile(superAdminData.data);
      }
    } catch (err) {
      console.error("Failed to load user info:", err);
      setProfile(null);
    }
  };

  // When the app opens, ask the backend: "is someone logged in?"
  useEffect(() => {
    async function checkLogin() {
      try {
        const user = await authService.me();
        setUser(user);
        await setProfileData(user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    checkLogin();
  }, []);

  const login = async (
    credentials: LoginCredentials,
  ): Promise<void | TwoFactorResponse> => {
    const data = await authService.login(credentials); // backend sets the cookies

    if (data.requires2FA) {
      return data;
    }
    if (data.user) {
      setUser(data.user);
      await setProfileData(data.user);
    }
  };

  const register = async (credentials: RegisterCredentials) => {
    const data = await authService.register(credentials); // backend sets the cookies
    setUser(data.user ?? data);
    await setProfileData(data.user ?? data);
  };

  const forgotPassword = async (email: string) => {
    await authService.forgotPassword(email); // backend sets the cookies
  };

  const resetPassword = async (credentials: ResetPasswordCredentials) => {
    const data = await authService.resetPassword(credentials);
    console.log(data);
  };

  const logout = async (): Promise<void> => {
    await authService.logout(); // backend deletes the cookies
    setUser(null);
    setProfile(null);
  };

  const verifyTwoFactor = async (code: string, tempToken: string) => {
    const data = await authService.verifyTwoFactor({ tempToken, code }); // backend sets the cookies
    setUser(data.user ?? data);
    await setProfileData(data.user ?? data);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        setProfile,
        setUser,
        register,
        verifyTwoFactor,
        forgotPassword,
        resetPassword,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
