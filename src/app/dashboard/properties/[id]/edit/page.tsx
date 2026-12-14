"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PropertyForm } from "@/components/dashboard/property-form";
import { usePropertyQuery } from "@/lib/api";

export default function EditPropertyPage() {
  const { id } = useParams<{ id: string }>();
  const { data: property, isLoading, isError } = usePropertyQuery(id);
  if (isLoading) return <p>Loading property…</p>;
  if (isError || !property) return <div className="empty-state"><h1>Property not found</h1><Link href="/dashboard/properties">Back to properties</Link></div>;
  return <div className="dashboard-page"><div className="dashboard-welcome"><div><p className="dashboard-kicker">UPDATE LISTING</p><h1>Edit property</h1><p>Update the details people use to find this home.</p></div><Link href="/dashboard/properties" className="back-link"><ArrowLeft size={15} /> All properties</Link></div><PropertyForm property={property} /></div>;
}
