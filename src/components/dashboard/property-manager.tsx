"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Plus, Trash2 } from "lucide-react";
import type { Property } from "@/types";
import { formatPrice } from "@/utils/format";
import { useDeletePropertyMutation } from "@/lib/api";

export function PropertyManager({ properties }: { properties: Property[] }) {
  const [notice, setNotice] = useState("");
  const [statusFilter, setStatusFilter] = useState("All listings");
  const [deleteProperty] = useDeletePropertyMutation();
  async function removeProperty(property: Property) {
    try { await deleteProperty(property.id).unwrap(); setNotice(`“${property.title}” was removed.`); }
    catch { setNotice("Could not remove this listing. Please try again."); }
  }
  const visibleItems = properties.filter((property) => statusFilter === "All listings" || property.status === statusFilter);
  return <>
    <div className="dashboard-list-toolbar"><span>{properties.length} properties</span><select aria-label="Filter listings" onChange={(event) => setStatusFilter(event.target.value)} value={statusFilter}><option>All listings</option><option>Active</option><option>Pending</option><option>Draft</option></select></div>
    {notice && <p className="demo-notice" role="status">{notice}<button onClick={() => setNotice("")} type="button">Dismiss</button></p>}
    {properties.length === 0 ? <div className="empty-state"><span className="empty-icon"><Plus size={21} /></span><h3>Your next listing starts here</h3><p>Add a property and keep its details together in your workspace.</p><Link href="/dashboard/properties/create" className="button button-dark">Add a property <Plus size={14} /></Link></div> : visibleItems.length === 0 ? <div className="empty-state"><h3>No {statusFilter.toLowerCase()} listings</h3><p>Choose another status to see more properties.</p></div> : <div className="owner-properties-grid">{visibleItems.map((property) => <article className="owner-property-card" key={property.id}><Link href={`/properties/${property.id}`} className="owner-property-image" style={{ backgroundImage: `url('${property.images?.[0]?.url}')` }}><span className={`status-chip status-${property.status.toLowerCase()}`}>{property.status}</span><span className="row-arrow"><ArrowUpRight size={16} /></span></Link><div className="owner-property-info"><p>{property.locality}, {property.city}</p><Link href={`/dashboard/properties/${property.id}/edit`}><h2>{property.title}</h2></Link><strong>{formatPrice(property.price, property.transaction)}</strong><div><span>{property.bedrooms} beds</span><span>{property.area.toLocaleString("en-IN")} sq.ft.</span><Link href={`/dashboard/properties/${property.id}/edit`}>Edit listing <ArrowUpRight size={13} /></Link></div><button className="delete-property" onClick={() => removeProperty(property)} type="button"><Trash2 size={13} /> Remove listing</button></div></article>)}</div>}
    <p className="demo-note manager-note">Your listings are synced with your account.</p>
  </>;
}
