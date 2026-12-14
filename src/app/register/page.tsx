import Link from "next/link";
import type { Metadata } from "next";
import { Building2, ShieldCheck } from "lucide-react";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Create your account", robots: { index: false, follow: false } };

export default function RegisterPage() {
  return (
    <main className="auth-page">
      <div className="auth-visual"><Link href="/" className="brand auth-brand"><span className="brand-symbol"><Building2 size={18} /></span><span>Real Estate<span className="brand-period">.</span></span></Link><div className="auth-visual-copy"><p className="eyebrow eyebrow-light">YOUR NEXT CHAPTER</p><h1>Good things<br /><em>start at home.</em></h1><p>Create a space to save, explore and make your next move.</p></div><span className="auth-visual-caption">A MORE THOUGHTFUL WAY TO FIND HOME</span></div>
      <section className="auth-panel"><Link href="/" className="mobile-auth-brand brand"><span className="brand-symbol"><Building2 size={18} /></span><span>Real Estate<span className="brand-period">.</span></span></Link><div className="auth-card"><p className="dashboard-kicker">GET STARTED</p><h2>Create your account</h2><p className="auth-lede">One small step closer to a place of your own.</p><AuthForm mode="register" /><div className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></div><div className="auth-safe"><ShieldCheck size={15} /> Your information stays private.</div></div></section>
    </main>
  );
}
