import { createContext, useContext, useEffect, useState } from "react";
import { authService } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);       // null = nobody is logged in
  const [loading, setLoading] = useState(true); // true while we check the session

  // When the app opens, ask the backend: "is someone logged in?"
    useEffect(() => {
      async function checkLogin() {
        try {
          const user = await authService.me();
          console.log("he is the user -> ");
          console.log(user);
          setUser(user);
        } catch {
          setUser(null);
        }
        setLoading(false);
      }
      checkLogin();
    }, []);

  const login = async (credentials) => {
    const data = await authService.login(credentials); // backend sets the cookies
    if (data.requires2FA)
      return data;
    setUser(data.user ?? data);
  };
  const register = async (credentials) => {
    const data = await authService.register(credentials); // backend sets the cookies
    setUser(data.user ?? data);
  };

  const forgotPassword = async (email) => {

    const data = await authService.forgotPassword(email); // backend sets the cookies
    console.log("data");
    // setUser(data.user ?? data);
  };

  const resetPassword = async (token, newPassword) => {
    const data = await authService.resetPassword(token, newPassword);
    console.log(data);
  }

  const logout = async () => {
    await authService.logout(); // backend deletes the cookies
    setUser(null);
  };


  const verifyTwoFactor = async (code, tempToken) => {
    const data = await authService.verifyTwoFactor({tempToken, code}); // backend sets the cookies
    setUser(data.user ?? data);
  };


  return (
    <AuthContext.Provider value={{ user, register, verifyTwoFactor ,forgotPassword, resetPassword ,loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);