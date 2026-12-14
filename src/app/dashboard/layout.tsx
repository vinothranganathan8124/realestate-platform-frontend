import type { ReactNode } from "react";
import { Suspense } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export const metadata = { robots: { index: false, follow: false } };

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={<DashboardFallback />}><DashboardShell>{children}</DashboardShell></Suspense>;
}

function DashboardFallback() {
  return <div className="dashboard-shell"><aside className="dashboard-sidebar"><div className="brand dashboard-brand">Real Estate</div><span className="dashboard-kicker">LOADING WORKSPACE</span></aside><main className="dashboard-main"><div className="dashboard-content"><div className="dashboard-skeleton" /></div></main></div>;
}
