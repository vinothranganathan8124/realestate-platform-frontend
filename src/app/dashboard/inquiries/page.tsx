import type { Metadata } from "next";
import { InquiryList } from "@/components/dashboard/inquiry-list";

export const metadata: Metadata = { title: "Inquiries received" };

export default function ReceivedInquiriesPage() {
  return <div className="dashboard-page"><div className="dashboard-welcome"><div><p className="dashboard-kicker">PEOPLE LOOKING FOR HOME</p><h1>Inquiries received</h1><p>Keep conversations moving and find the right person for your place.</p></div></div><section className="dashboard-panel inquiry-page-panel"><InquiryList mode="received" /></section></div>;
}
