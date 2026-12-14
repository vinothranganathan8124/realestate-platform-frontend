"use client";
import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { makeStore, type AppStore } from "@/lib/store";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<AppStore | null>(null);
  useEffect(() => {
    const timer = window.setTimeout(() => setStore(makeStore()), 0);
    return () => window.clearTimeout(timer);
  }, []);
  if (!store) return <main className="dashboard-access-check" aria-busy="true"><span className="root-loading-mark">R</span><p>Loading Real Estate…</p></main>;
  return <Provider store={store}>{children}</Provider>;
}
