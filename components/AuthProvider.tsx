"use client";

import { useEffect } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { authService } from "../services/auth.service";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, setLoading } = useAuthStore();

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("access_token");
      if (token) {
        try {
          const user = await authService.getCurrentUser();
          setUser(user);
        } catch {
          // Error is handled by api interceptor which removes token
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    initAuth();
  }, [setUser, setLoading]);

  return <>{children}</>;
}
