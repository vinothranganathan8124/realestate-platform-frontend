import type { Metadata } from "next";
import { InquiryList } from "@/components/dashboard/inquiry-list";

export const metadata: Metadata = { title: "My inquiries" };

export default function MyInquiriesPage() {
  return <div className="dashboard-page"><div className="dashboard-welcome"><div><p className="dashboard-kicker">YOUR HOME SEARCH</p><h1>My inquiries</h1><p>Keep track of the places you&apos;ve reached out about.</p></div></div><section className="dashboard-panel inquiry-page-panel"><InquiryList mode="sent" /></section></div>;
}
