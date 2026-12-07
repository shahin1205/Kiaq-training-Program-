import React, { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);
const DEMO_USER = { email: "admin@example.com", password: "admin123", name: "Admin User" };

function createToken(email) {
  return btoa(JSON.stringify({ email, issuedAt: Date.now() }));
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try {
      const saved = localStorage.getItem("employeePortalSession");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = (email, password) => {
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      const next = {
        token: createToken(email),
        user: { email: DEMO_USER.email, name: DEMO_USER.name },
        loggedInAt: Date.now()
      };
      localStorage.setItem("employeePortalSession", JSON.stringify(next));
      setSession(next);
      return { success: true };
    }
    return { success: false, message: "Invalid email or password." };
  };

  const logout = () => {
    localStorage.removeItem("employeePortalSession");
    setSession(null);
  };

  const value = useMemo(
    () => ({ session, isAuthenticated: Boolean(session?.token), login, logout }),
    [session]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}