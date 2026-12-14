"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ChevronDown,
  ClipboardList,
  LayoutDashboard,
  MessageSquareText,
  Plus,
} from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/features/auth/auth-provider";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/properties", label: "My properties", icon: Building2 },
  { href: "/dashboard/inquiries", label: "Inquiries received", icon: MessageSquareText },
  { href: "/dashboard/my-inquiries", label: "My inquiries", icon: ClipboardList },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const { user, ready, signOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, router, user]);

  if (!ready || !user) return <main className="dashboard-access-check"><span className="root-loading-mark">N</span><p>Checking your workspace…</p></main>;

  if (user.role !== "owner") {
    return (
      <main className="forbidden-page" role="alert">
        <Link className="brand forbidden-brand" href="/"><span className="brand-symbol"><Building2 size={18} /></span><span>Real Estate<span className="brand-period">.</span></span></Link>
        <section className="forbidden-card">
          <span className="forbidden-code">403 <span>ACCESS RESTRICTED</span></span>
          <span className="forbidden-icon"><Building2 size={24} /></span>
          <p className="dashboard-kicker">OWNER WORKSPACE</p>
          <h1>This space is for property owners.</h1>
          <p className="forbidden-copy">Your account is all set. Explore homes and find the right place for your next chapter.</p>
          <Link className="button button-dark" href="/">Explore homes <ArrowRight size={16} /></Link>
        </section>
        <p className="forbidden-footer">Signed in as {user.email}</p>
      </main>
    );
  }

  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Link className="brand dashboard-brand" href="/"><span className="brand-symbol"><Building2 size={18} /></span><span>Real Estate<span className="brand-period">.</span></span></Link>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav" aria-label="Dashboard navigation">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
            return (
              <Link className={`sidebar-link${active ? " sidebar-link-active" : ""}`} href={href} key={href}>
                <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
              </Link>
            );
          })}
        </nav>
        <Link className="sidebar-create" href="/dashboard/properties/create"><Plus size={16} /> Add a property</Link>
        <div className="sidebar-bottom">
          <div className="dashboard-user"><span className="user-avatar">{(user?.name ?? "User").split(" ").map((part) => part[0]).join("")}</span><span><strong>{user?.name ?? "User"}</strong><small>{user?.role === "buyer" ? "Home seeker" : "Property owner"}</small></span><ChevronDown size={15} /></div>
          <Link className="back-home" href="/"><ArrowLeft size={15} /> Back to Real Estate</Link>
          {user && <button className="back-home signout-link" onClick={signOut} type="button">Sign out</button>}
        </div>
      </aside>
      <section className="dashboard-main">
        <header className="dashboard-topbar"><span>Owner workspace</span><Link href="/dashboard/properties/create" className="button button-dark"><Plus size={15} /> Add property</Link></header>
        <main className="dashboard-content">{children}</main>
      </section>
    </div>
  );
}

