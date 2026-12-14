import type { Metadata } from "next";
import { PropertyForm } from "@/components/dashboard/property-form";

export const metadata: Metadata = { title: "Add a property" };

export default function CreatePropertyPage() {
  return <div className="dashboard-page"><div className="dashboard-welcome"><div><p className="dashboard-kicker">NEW LISTING</p><h1>List a property</h1><p>Share a few details to get your listing started.</p></div></div><PropertyForm /></div>;
}
