"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/features/auth/auth-provider";
import { useLoginMutation, useRegisterMutation } from "@/lib/api";

type AuthValues = { name: string; email: string; phone: string; password: string; confirmPassword: string; role: "buyer" | "owner" };
const loginSchema = z.object({ email: z.string().email("Enter a valid email address."), password: z.string().min(8, "Use at least 8 characters.") });
const registerSchema = z.object({ name: z.string().min(2, "Enter your name."), email: z.string().email("Enter a valid email address."), phone: z.string().min(10, "Enter a valid phone number."), password: z.string().min(8, "Use at least 8 characters."), confirmPassword: z.string().min(8, "Confirm your password."), role: z.enum(["buyer", "owner"]) }).refine((values) => values.password === values.confirmPassword, { message: "Passwords do not match.", path: ["confirmPassword"] });

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [showPassword, setShowPassword] = useState(false);
  const [complete, setComplete] = useState(false);
  const router = useRouter();
  const { setUser } = useAuth();
  const [login] = useLoginMutation();
  const [registerUser] = useRegisterMutation();
  const isRegister = mode === "register";
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<AuthValues>({ defaultValues: { name: "", email: "", phone: "", password: "", confirmPassword: "", role: "buyer" } });

  const onSubmit = handleSubmit(async (values) => {
    const parsed = isRegister ? registerSchema.safeParse(values) : loginSchema.safeParse(values);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) { const field = issue.path[0]; if (typeof field === "string" && field in values) setError(field as keyof AuthValues, { message: issue.message }); }
      return;
    }
    try {
      const auth = isRegister
        ? await registerUser({ name: values.name, email: values.email, phone: values.phone, password: values.password, role: values.role }).unwrap()
        : await login({ email: values.email, password: values.password }).unwrap();
      setUser(auth.user, auth.accessToken, auth.refreshToken);
      if (auth.user.role !== "owner") {
        router.replace("/");
        return;
      }
      setComplete(true);
    } catch (error) { toast.error(apiError(error)); }
  });

  if (complete) return <div className="auth-complete" role="status"><span className="auth-complete-icon">✓</span><h2>{isRegister ? "Your account is ready." : "Welcome back."}</h2><p>You are signed in to Real Estate.</p><Link className="button button-dark" href="/dashboard">Continue to workspace <ArrowRight size={16} /></Link></div>;

  return <form className="auth-form" onSubmit={onSubmit} noValidate>
    {isRegister && <label>Full name<input autoComplete="name" {...register("name")} placeholder="Your name" />{errors.name && <small className="field-error">{errors.name.message}</small>}</label>}
    <label>Email address<input autoComplete="email" {...register("email")} placeholder="you@example.com" type="email" />{errors.email && <small className="field-error">{errors.email.message}</small>}</label>
    {isRegister && <label>Phone number<input autoComplete="tel" {...register("phone")} placeholder="+91 98765 43210" type="tel" />{errors.phone && <small className="field-error">{errors.phone.message}</small>}</label>}
    <label>Password<span className="password-field"><input autoComplete={isRegister ? "new-password" : "current-password"} {...register("password")} placeholder="At least 8 characters" type={showPassword ? "text" : "password"} /><button aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)} type="button">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span>{errors.password && <small className="field-error">{errors.password.message}</small>}</label>
    {isRegister && <><label>Confirm password<input autoComplete="new-password" {...register("confirmPassword")} placeholder="Enter your password again" type="password" />{errors.confirmPassword && <small className="field-error">{errors.confirmPassword.message}</small>}</label><label>I am here to<select {...register("role")}><option value="buyer">Find a home</option><option value="owner">List a property</option></select></label></>}
    <button className="button button-dark auth-submit" disabled={isSubmitting} type="submit">{isSubmitting ? "Please wait…" : isRegister ? "Create account" : "Sign in"}<ArrowRight size={16} /></button>
  </form>;
}

function apiError(error: unknown): string {
  if (error && typeof error === "object" && "data" in error) { const data = (error as { data?: { message?: string } }).data; if (data?.message) return data.message; }
  return "Could not connect to the server. Please try again.";
}

