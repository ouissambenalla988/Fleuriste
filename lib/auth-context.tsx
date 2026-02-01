"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";

interface Admin {
  id: number;
  username: string;
  email: string;
}

interface AuthContextType {
  admin: Admin | null;
  isAuthenticated: boolean;
  isLoading: boolean;
<<<<<<< HEAD
  login: (email: string, password: string) => Promise<boolean>;
=======
  login: (email: string, password: string, rememberMe?: boolean) => Promise<boolean>;
>>>>>>> c418e50 (Site web Fleuriste)
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock admin credentials (in production, this would be verified against database)
const MOCK_ADMIN = {
  id: 1,
  username: "admin",
  email: "admin@fleuriste.com",
  // Password: admin123 (in production, this would be hashed)
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
<<<<<<< HEAD
    const storedAdmin = localStorage.getItem("admin_session");
=======
    if (typeof window === "undefined") {
      setIsLoading(false);
      return;
    }

    let storedAdmin = localStorage.getItem("admin_session");
    if (!storedAdmin) {
      storedAdmin = sessionStorage.getItem("admin_session");
    }
>>>>>>> c418e50 (Site web Fleuriste)
    if (storedAdmin) {
      try {
        setAdmin(JSON.parse(storedAdmin));
      } catch {
        localStorage.removeItem("admin_session");
<<<<<<< HEAD
=======
        sessionStorage.removeItem("admin_session");
>>>>>>> c418e50 (Site web Fleuriste)
      }
    }
    setIsLoading(false);
  }, []);

<<<<<<< HEAD
  const login = useCallback(async (email: string, password: string) => {
=======
  const login = useCallback(async (email: string, password: string, rememberMe: boolean = false) => {
>>>>>>> c418e50 (Site web Fleuriste)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Mock authentication (in production, verify against database)
    if (email === MOCK_ADMIN.email && password === "admin123") {
      const adminData = {
        id: MOCK_ADMIN.id,
        username: MOCK_ADMIN.username,
        email: MOCK_ADMIN.email,
      };
      setAdmin(adminData);
<<<<<<< HEAD
      localStorage.setItem("admin_session", JSON.stringify(adminData));
=======
      
      if (typeof window !== "undefined") {
        if (rememberMe) {
          localStorage.setItem("admin_session", JSON.stringify(adminData));
          sessionStorage.removeItem("admin_session");
        } else {
          sessionStorage.setItem("admin_session", JSON.stringify(adminData));
          localStorage.removeItem("admin_session");
        }
      }
>>>>>>> c418e50 (Site web Fleuriste)
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setAdmin(null);
<<<<<<< HEAD
    localStorage.removeItem("admin_session");
=======
    if (typeof window !== "undefined") {
      localStorage.removeItem("admin_session");
      sessionStorage.removeItem("admin_session");
      window.location.href = "/admin/login";
    }
>>>>>>> c418e50 (Site web Fleuriste)
  }, []);

  return (
    <AuthContext.Provider
      value={{
        admin,
        isAuthenticated: !!admin,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
