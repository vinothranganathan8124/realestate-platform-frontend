"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/features/auth/auth-provider";

export function OwnerListPropertyButton() {
  const { user } = useAuth();

  if (user?.role !== "owner") return null;

  return (
    <Link href="/dashboard/properties/create" className="button button-dark">
      List your property <ArrowRight size={17} />
    </Link>
  );
}
