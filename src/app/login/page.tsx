import Link from "next/link";
import type { Metadata } from "next";
import { Building2, ShieldCheck } from "lucide-react";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Sign in", robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <main className="auth-page">
      <div className="auth-visual"><Link href="/" className="brand auth-brand"><span className="brand-symbol"><Building2 size={18} /></span><span>Real Estate<span className="brand-period">.</span></span></Link><div className="auth-visual-copy"><p className="eyebrow eyebrow-light">A PLACE TO BEGIN AGAIN</p><h1>Come on in.<br /><em>You&apos;re home.</em></h1><p>Your next chapter is only a few steps away.</p></div><span className="auth-visual-caption">A MORE THOUGHTFUL WAY TO FIND HOME</span></div>
      <section className="auth-panel"><Link href="/" className="mobile-auth-brand brand"><span className="brand-symbol"><Building2 size={18} /></span><span>Real Estate<span className="brand-period">.</span></span></Link><div className="auth-card"><p className="dashboard-kicker">WELCOME BACK</p><h2>Sign in to Real Estate</h2><p className="auth-lede">Pick up where your home search left off.</p><AuthForm mode="login" /><div className="auth-switch">New to Real Estate? <Link href="/register">Create an account</Link></div><div className="auth-safe"><ShieldCheck size={15} /> Your information stays private.</div></div></section>
    </main>
  );
}
