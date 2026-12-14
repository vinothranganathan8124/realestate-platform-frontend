import Link from "next/link";
import { ArrowLeft, House } from "lucide-react";

export default function NotFound() {
  return <main className="not-found-page"><span className="not-found-icon"><House size={24} /></span><p className="dashboard-kicker">A LITTLE DETOUR</p><h1>This place isn&apos;t on the map.</h1><p>The page may have moved or the home may no longer be available.</p><Link href="/" className="button button-dark"><ArrowLeft size={15} /> Back to Real Estate</Link></main>;
}
