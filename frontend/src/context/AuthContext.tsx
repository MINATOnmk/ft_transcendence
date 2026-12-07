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
import api, { refreshSession, SESSION_EXPIRED_EVENT } from "@/APIs/api";
import {
  UserRole,
  type ClinicAdminType,
  type DoctorType,
  type PatientType,
  type ReceptionType,
  type SuperUserType,
} from "@/types/UsersTypes";
import axios from "axios";
import { toast } from "react-toastify";
import { chatSocketService } from "@/services/chatSocketService";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | null>(null);


interface AuthProviderProps {
  children: ReactNode;
}

const PROFILE_ENDPOINTS: Partial<Record<UserRole, (id: string) => string>> = {
  [UserRole.DOCTOR]: () => `/doctor/me`,
  [UserRole.CLINIC_ADMIN]: () => `/clinic-admin/me`,
  [UserRole.RECEPTION_EMPLOYEE]: () => `/reception/me`,
  [UserRole.PATIENT]: () => `/patient/me`,
  [UserRole.SUPER_ADMIN]: () => `/super-users/me`,
};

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
    if (!user) return null;

    const id = user.id ?? user.userId;
    if (!id) return null;

    try {
      const getEndpoint = PROFILE_ENDPOINTS[user.role];

      if (getEndpoint) {
        const res = await api.get(getEndpoint(id)).then((response) => {
          if (
            user.role === UserRole.PATIENT ||
            user.role === UserRole.SUPER_ADMIN
          ) {
            return response.data;
          }
          return response.data.data;
        });
        if (user.role === UserRole.PATIENT) {
          setProfile((prev) => ({
            ...prev,
            id: res.id,
            user_id: id,
            user: user,
            first_name: res.firstName,
            last_name: res.lastName,
            photo_url: res.photo_url,
            phone: res.phone,
            cin: res.cin,
            dateOfBirth: res.dateOfBirth,
            gender: res.gender,
            address: res.address,
            emergencyContactPhone: res.emergencyContactPhone,
            isProfileComplete: res.isProfileComplete,
            created_at: res.created_at,
            updated_at: res.updated_at,
          }));
        } else if (user.role === UserRole.SUPER_ADMIN) {
          setProfile((prev) => ({
            ...prev,
            idd: "",
            id: res.id,
            user_id: id,
            user: user,
            first_name: res.firstName,
            last_name: res.lastName,
            photo_url: res.photo_url,
            created_at: res.created_at,
            updated_at: res.updated_at,
          }));
        } else {
          setProfile(res);
        }
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const message =
          err.response?.data?.message ||
          "can't fetch profile data, please try again later.";
        toast.error(message);
      }
      console.error("Failed to load user info:", err);
      setProfile(null);
    }
  };

  // check if the user is logged in
  useEffect(() => {
    async function checkLogin() {
      try {
        const user = await authService.session();
        setUser(user);
        if (user) await setProfileData(user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    checkLogin();
  }, []);

  // listen for session expiration events (from the refreshSession function)
  useEffect(() => {
    const onSessionExpired = () => {
      setUser(null);
      setProfile(null);
    };
    window.addEventListener(SESSION_EXPIRED_EVENT, onSessionExpired);
    return () =>
      window.removeEventListener(SESSION_EXPIRED_EVENT, onSessionExpired);
  }, []);

  const socketUserId = user?.id ?? user?.userId ?? null;

  useEffect(() => {
    if (!socketUserId) return;

    chatSocketService.connect();
    return () => {
      chatSocketService.disconnect();
    };
  }, [socketUserId]);

  // refresh the session every 10 minutes
  useEffect(() => {
    if (!user) return;
    const timer = setInterval(
      () => {
        refreshSession().catch(() => {
          window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
        });
      },
      10 * 60 * 1000,
    );
    return () => clearInterval(timer);
  }, [user]);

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
    await authService.resetPassword(credentials);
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
