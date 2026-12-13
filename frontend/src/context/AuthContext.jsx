import { createContext, useContext, useEffect, useState } from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check existing login when application starts
  useEffect(() => {
    const verifyUser = async () => {
      const token = localStorage.getItem("meetora_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/me");

        if (response.data.success) {
          setUser(response.data.user);

          localStorage.setItem(
            "meetora_user",
            JSON.stringify(response.data.user),
          );
        }
      } catch (error) {
        console.error(
          "Authentication verification failed:",
          error.response?.data?.message || error.message,
        );

        localStorage.removeItem("meetora_token");
        localStorage.removeItem("meetora_user");

        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, []);

  // Save login/register information
  const setAuth = (token, userData) => {
    localStorage.setItem("meetora_token", token);

    localStorage.setItem("meetora_user", JSON.stringify(userData));

    setUser(userData);
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem("meetora_token");
    localStorage.removeItem("meetora_user");

    setUser(null);
  };

  const value = {
    user,
    loading,
    setAuth,
    logout,
    isAuthenticated: Boolean(user),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
