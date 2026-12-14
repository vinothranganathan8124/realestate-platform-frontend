import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider } from "@/features/auth/auth-provider";
import { StoreProvider } from "@/lib/store-provider";
import { ToastNotifications } from "@/components/notifications/toast-notifications";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Real Estate — Find a place to belong",
    template: "%s | Real Estate",
  },
  description:
    "Find a place that feels like you. Explore homes to buy or rent with Real Estate.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Real Estate",
    title: "Real Estate — Find a place to belong",
    description: "Find a place that feels like you. Explore homes to buy or rent with Real Estate.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col"><StoreProvider><AuthProvider>{children}<ToastNotifications /></AuthProvider></StoreProvider></body>
    </html>
  );
}
