"use client";

import Link from "next/link";
import { Building2, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/features/auth/auth-provider";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const firstName = user?.name?.trim().split(/\s+/)[0] || "Account";

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Real Estate home" onClick={() => setMenuOpen(false)}>
        <span className="brand-symbol"><Building2 size={19} strokeWidth={1.7} /></span>
        <span>Real Estate<span className="brand-period">.</span></span>
      </Link>

      <button
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        type="button"
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={`main-nav${menuOpen ? " main-nav-open" : ""}`} aria-label="Main navigation">
        <Link href="/" className="nav-link nav-link-active" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link href="/properties?transaction=buy" className="nav-link" onClick={() => setMenuOpen(false)}>Buy</Link>
        <Link href="/properties?transaction=rent" className="nav-link" onClick={() => setMenuOpen(false)}>Rent</Link>
        <a href="#list-your-property" className="nav-link" onClick={() => setMenuOpen(false)}>List property</a>
      </nav>

      <div className="header-actions">
        {user ? <>{user.role === "owner" && <Link href="/dashboard" className="login-link header-profile">{firstName}&apos;s workspace</Link>}<button className="button button-outline" onClick={signOut} type="button">Sign out</button></> : <><Link href="/login" className="login-link">Log in</Link><Link href="/register" className="button button-outline">Create account</Link></>}
      </div>
    </header>
  );
}

