"use client";
import Link from "next/link";
import { ArrowUpRight, MessageSquareText } from "lucide-react";
import type { Inquiry, InquiryStatus } from "@/types";
import { useMyInquiriesQuery, useOwnerInquiriesQuery, useUpdateInquiryStatusMutation } from "@/lib/api";

export function InquiryList({ mode }: { mode: "received" | "sent" }) {
  const received = useOwnerInquiriesQuery(undefined, { skip: mode !== "received" });
  const sent = useMyInquiriesQuery(undefined, { skip: mode !== "sent" });
  const items: Inquiry[] = mode === "received" ? received.data ?? [] : sent.data ?? [];
  const loading = mode === "received" ? received.isLoading : sent.isLoading;
  const error = mode === "received" ? received.isError : sent.isError;
  const [updateStatus] = useUpdateInquiryStatusMutation();
  async function changeStatus(id: string, status: InquiryStatus) { try { await updateStatus({ id, status }).unwrap(); } catch { /* query remains available; a later refetch restores server state */ } }
  if (loading) return <p className="loading-message">Loading inquiries…</p>;
  if (error) return <p className="form-error" role="alert">Could not load inquiries.</p>;
  if (!items.length) return <div className="empty-state"><span className="empty-icon"><MessageSquareText size={21} /></span><h3>No inquiries yet</h3><p>When someone reaches out about a home, you&apos;ll see it here.</p></div>;
  return <div className="inquiry-table-wrap"><table className="inquiry-table"><thead><tr><th>{mode === "received" ? "PERSON" : "PROPERTY"}</th><th>MESSAGE</th><th>RECEIVED</th><th>STATUS</th><th /></tr></thead><tbody>{items.map((inquiry) => <tr key={inquiry.id}><td><div className="table-person"><span className="inquiry-initials">{inquiry.name.split(" ").map((part) => part[0]).join("")}</span><span><strong>{mode === "received" ? inquiry.name : inquiry.propertyTitle}</strong><small>{mode === "received" ? inquiry.email : `To ${inquiry.name}`}</small></span></div></td><td className="message-cell">{inquiry.message}</td><td>{inquiry.createdAt}</td><td>{mode === "received" ? <select aria-label={`Update status for ${inquiry.name}`} className={`status-select status-${inquiry.status.toLowerCase()}`} onChange={(event) => changeStatus(inquiry.id, event.target.value as InquiryStatus)} value={inquiry.status}><option>New</option><option>Contacted</option><option>Closed</option></select> : <span className={`status-chip status-${inquiry.status.toLowerCase()}`}>{inquiry.status}</span>}</td><td><Link className="row-arrow" href={`/properties/${inquiry.propertyId}`} aria-label={`View ${inquiry.propertyTitle}`}><ArrowUpRight size={16} /></Link></td></tr>)}</tbody></table></div>;
}
