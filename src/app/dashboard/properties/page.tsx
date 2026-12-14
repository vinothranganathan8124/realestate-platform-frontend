"use client";
import Link from "next/link";
import { Plus } from "lucide-react";
import { PropertyManager } from "@/components/dashboard/property-manager";
import { usePropertiesQuery } from "@/lib/api";

export default function DashboardPropertiesPage() {
  const { data, isLoading, isError } = usePropertiesQuery({ page: "1", pageSize: "100" });
  return <div className="dashboard-page"><div className="dashboard-welcome"><div><p className="dashboard-kicker">YOUR WORKSPACE</p><h1>My properties</h1><p>Keep the places you&apos;ve listed organised in one spot.</p></div><Link href="/dashboard/properties/create" className="button button-dark"><Plus size={16} /> Add a property</Link></div>{isLoading ? <p>Loading your properties…</p> : isError ? <p className="form-error">Could not load properties.</p> : <PropertyManager properties={data?.items ?? []} />}</div>;
}
