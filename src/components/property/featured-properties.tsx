"use client";
import { PropertyCard } from "@/components/property/property-card";
import { usePropertiesQuery } from "@/lib/api";

export function FeaturedProperties() {
  const { data, isLoading, isError } = usePropertiesQuery({ page: "1", pageSize: "3", sort: "newest" });
  if (isLoading) return <p className="loading-message">Loading homes…</p>;
  if (isError) return <p className="form-error">Could not load featured homes.</p>;
  return <div className="listing-grid home-listing-grid">{(data?.items ?? []).map((property) => <PropertyCard key={property.id} property={property} />)}</div>;
}
