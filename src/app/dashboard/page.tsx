"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, CircleDollarSign, MessageSquareText, Plus, Sparkles } from "lucide-react";
import { usePropertiesQuery, useOwnerInquiriesQuery } from "@/lib/api";
import { useAuth } from "@/features/auth/auth-provider";
import { formatPrice } from "@/utils/format";

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: propertyData } = usePropertiesQuery({ page: "1", pageSize: "100" });
  const { data: inquiryData } = useOwnerInquiriesQuery();
  const inquiries = Array.isArray(inquiryData) ? inquiryData : [];
  const properties = propertyData?.items ?? [];
  const active = properties.filter((item) => item.status === "Active").length;
  const pending = properties.filter((item) => item.status === "Pending").length;
  return <div className="dashboard-page"><div className="dashboard-welcome"><div><p className="dashboard-kicker">YOUR OWNER OVERVIEW</p><h1>Welcome, {user?.name ?? "there"}</h1><p>Here&apos;s what&apos;s happening with your homes.</p></div><Link href="/dashboard/properties/create" className="button button-dark"><Plus size={16} /> Add a property</Link></div>
    <div className="metric-grid"><article className="metric-card"><span className="metric-icon metric-icon-blue"><Building2 size={18} /></span><span className="metric-label">Total properties</span><strong>{properties.length}</strong><small>Across your workspace</small></article><article className="metric-card"><span className="metric-icon metric-icon-green"><Sparkles size={18} /></span><span className="metric-label">Active listings</span><strong>{active}</strong><small>{pending} pending review</small></article><article className="metric-card"><span className="metric-icon metric-icon-peach"><MessageSquareText size={18} /></span><span className="metric-label">Total inquiries</span><strong>{inquiries.length}</strong><small>From people looking for home</small></article><article className="metric-card"><span className="metric-icon metric-icon-lilac"><CircleDollarSign size={18} /></span><span className="metric-label">Listing views</span><strong>—</strong><small>Not provided by the API</small></article></div>
    <div className="dashboard-columns"><section className="dashboard-panel"><div className="panel-heading"><div><p className="dashboard-kicker">YOUR HOMES</p><h2>Recent properties</h2></div><Link href="/dashboard/properties">View all <ArrowRight size={14} /></Link></div><div className="recent-property-list">{properties.slice(0, 3).map((property) => <article className="recent-property" key={property.id}><span className="recent-property-image" style={{ backgroundImage: `url('${property.images?.[0]?.url}')` }} /><div className="recent-property-copy"><strong>{property.title}</strong><span>{property.locality}, {property.city}</span><small>{formatPrice(property.price, property.transaction)}</small></div><span className={`status-chip status-${property.status.toLowerCase()}`}>{property.status}</span><Link className="row-arrow" href={`/dashboard/properties/${property.id}/edit`} aria-label={`Edit ${property.title}`}><ArrowUpRight size={16} /></Link></article>)}</div></section><section className="dashboard-panel inquiry-panel"><div className="panel-heading"><div><p className="dashboard-kicker">NEW CONNECTIONS</p><h2>Recent inquiries</h2></div><Link href="/dashboard/inquiries">View all <ArrowRight size={14} /></Link></div><div className="recent-inquiry-list">{inquiries.slice(0, 3).map((inquiry) => <article className="recent-inquiry" key={inquiry.id}><span className="inquiry-initials">{inquiry.name.split(" ").map((part) => part[0]).join("")}</span><div><strong>{inquiry.name}</strong><span>{inquiry.propertyTitle}</span></div><small>{inquiry.createdAt}</small></article>)}</div></section></div>
    <div className="dashboard-callout"><div><span className="callout-icon"><Sparkles size={18} /></span><div><strong>Have another place to share?</strong><span>It only takes a few details to get your next listing started.</span></div></div><Link href="/dashboard/properties/create">Create a listing <ArrowRight size={15} /></Link></div></div>;
}

