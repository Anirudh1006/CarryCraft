import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // shopper
  const [admin, setAdmin] = useState(null); // owner
  const [loading, setLoading] = useState(true);

  async function refreshSession() {
    setLoading(true);
    // Try shopper session first, then admin session. Both use the same
    // "token" cookie, so whichever role last logged in wins for /me checks.
    try {
      const res = await api.get("/user/me");
      setUser(res.data.user);
      setAdmin(null);
    } catch {
      setUser(null);
      try {
        const res = await api.get("/owner/me");
        setAdmin(res.data.owner);
      } catch {
        setAdmin(null);
      }
    }
    setLoading(false);
  }

  useEffect(() => {
    refreshSession();
  }, []);

  async function loginUser(email, password) {
    const res = await api.post("/user/login", { email, password });
    setUser(res.data.user);
    setAdmin(null);
    return res.data;
  }

  async function registerUser(payload) {
    const res = await api.post("/user/register", payload);
    setUser(res.data.user);
    return res.data;
  }

  async function loginAdmin(email, password) {
    const res = await api.post("/owner/login", { email, password });
    setAdmin(res.data.owner);
    setUser(null);
    return res.data;
  }

  async function registerAdmin(payload) {
    const res = await api.post("/owner/register", payload);
    setAdmin(res.data.owner);
    return res.data;
  }

  async function logout() {
    if (admin) {
      await api.get("/owner/logout");
      setAdmin(null);
    } else {
      await api.get("/user/logout");
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        admin,
        loading,
        loginUser,
        registerUser,
        loginAdmin,
        registerAdmin,
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
