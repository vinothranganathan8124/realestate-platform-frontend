"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useDispatch } from "react-redux";
import type { User } from "@/types";
import { ACCESS_KEY, REFRESH_KEY, apiSlice, useLogoutMutation, useMeQuery } from "@/lib/api";

type AuthContextValue = { user: User | null; ready: boolean; setUser: (user: User, accessToken?: string, refreshToken?: string) => void; signOut: () => void };
const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [sessionUser, setSessionUser] = useState<User | null>(null);
  const dispatch = useDispatch();
  const [logout] = useLogoutMutation();
  const { data: user, isLoading, isError } = useMeQuery(undefined, { skip: !token });

  useEffect(() => { const timer = window.setTimeout(() => { setToken(localStorage.getItem(ACCESS_KEY)); setHydrated(true); }, 0); return () => window.clearTimeout(timer); }, []);
  useEffect(() => { if (isError) { const timer = window.setTimeout(() => { localStorage.removeItem(ACCESS_KEY); localStorage.removeItem(REFRESH_KEY); setToken(null); setSessionUser(null); }, 0); return () => window.clearTimeout(timer); } }, [isError]);

  const value = useMemo<AuthContextValue>(() => ({
    user: token ? user ?? sessionUser : null,
    ready: hydrated && (token === null || !isLoading),
    setUser(nextUser, accessToken, refreshToken) {
      if (accessToken) { localStorage.setItem(ACCESS_KEY, accessToken); setToken(accessToken); }
      if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken);
      setSessionUser(nextUser);
    },
    signOut() {
      const refreshToken = localStorage.getItem(REFRESH_KEY);
      if (refreshToken) {
        void logout({ refreshToken }).finally(() => dispatch(apiSlice.util.resetApiState()));
      } else {
        dispatch(apiSlice.util.resetApiState());
      }
      localStorage.removeItem(ACCESS_KEY); localStorage.removeItem(REFRESH_KEY); setToken(null); setSessionUser(null);
    },
  }), [dispatch, hydrated, isLoading, logout, sessionUser, token, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}

