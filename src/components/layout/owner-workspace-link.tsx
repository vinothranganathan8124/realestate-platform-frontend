"use client";

import Link from "next/link";
import { useAuth } from "@/features/auth/auth-provider";

export function OwnerWorkspaceLink() {
  const { user } = useAuth();

  if (user?.role !== "owner") return null;

  return <Link href="/dashboard">Owner workspace</Link>;
}
