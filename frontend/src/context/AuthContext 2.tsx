import { createContext, useEffect, useState, type ReactNode } from "react";
import { authService } from "../services/authService";
import type {
  User,
  LoginCredentials,
  RegisterCredentials,
  TwoFactorResponse,
  AuthContextType,
  ResetPasswordCredentials,
} from '../types/auth'

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null); // null = nobody is logged in
  const [loading, setLoading] = useState(true); // true while we check the session

  // When the app opens, ask the backend: "is someone logged in?"
  useEffect(() => {
    async function checkLogin() {
      try {
        const user = await authService.me();
        setUser(user);
      } catch {
        setUser(null);
      }
      setLoading(false);
    }
    checkLogin();
  }, []);

  const login = async (
    credentials: LoginCredentials,
  ): Promise<void | TwoFactorResponse> => {
    const data  = await authService.login(credentials); // backend sets the cookies

    if (data.requires2FA) {
      return data;
    }
    if (data.user)
      setUser(data.user);
  };

  const register = async (credentials : RegisterCredentials) => {
    const data = await authService.register(credentials); // backend sets the cookies
    setUser(data.user ?? data);
  };

  const forgotPassword = async (email : string) => {
    await authService.forgotPassword(email); // backend sets the cookies
  };

  const resetPassword = async (credentials : ResetPasswordCredentials) => {
    const data = await authService.resetPassword(credentials);
    console.log(data);
  };

  const logout = async () : Promise<void> => {
    await authService.logout(); // backend deletes the cookies
    setUser(null);
  };

  const verifyTwoFactor = async (code : string, tempToken : string) => {
    const data = await authService.verifyTwoFactor({ tempToken, code }); // backend sets the cookies
    setUser(data.user ?? data);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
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
