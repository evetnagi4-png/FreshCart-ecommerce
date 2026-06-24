"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";

interface AuthContextType {
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  token: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

// Routes that require authentication
const PROTECTED_PATHS = ["/products", "/categories", "/prands", "/cart", "/checkout"];
// Routes only for guests (redirect to home if already logged in)
const GUEST_ONLY_PATHS = ["/login", "/register"];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const stored = localStorage.getItem("token");
    setToken(stored);
    setChecked(true);
  }, []);

  // Auth guard effect
  useEffect(() => {
    if (!checked) return;

    const isProtected = PROTECTED_PATHS.some((p) => pathname.startsWith(p));
    const isGuestOnly = GUEST_ONLY_PATHS.some((p) => pathname.startsWith(p));

    if (isProtected && !token) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
    if (isGuestOnly && token) {
      router.replace("/");
    }
  }, [checked, token, pathname, router]);

  const login = (newToken: string) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    router.push("/login");
  };

  // Don't flash protected content before check finishes
  if (!checked) return null;

  return (
    <AuthContext.Provider value={{ token, isAuthenticated: !!token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
