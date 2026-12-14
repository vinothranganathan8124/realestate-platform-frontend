"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, TriangleAlert } from "lucide-react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  return <main className="not-found-page"><span className="not-found-icon error-icon"><TriangleAlert size={23} /></span><p className="dashboard-kicker">SOMETHING WENT OFF COURSE</p><h1>Let&apos;s try that again.</h1><p>This page couldn&apos;t load just now.</p><div className="error-actions"><button className="button button-dark" onClick={() => reset()} type="button"><RefreshCw size={15} /> Try again</button><Link href="/" className="button button-outline">Go home</Link></div></main>;
}
