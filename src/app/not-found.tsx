import Link from "next/link";
import { ArrowLeft, BedDouble, Compass, Home, UtensilsCrossed } from "lucide-react";

export default function NotFound() {
  return <main className="recovery-page">
    <div><small>LET US GUIDE YOU BACK</small><strong>404</strong><h1>This route has moved.<br /><em>Your stay continues.</em></h1><p>The page may belong to an older version of the hotel website. Choose a live destination below.</p><nav><Link href="/"><Home /> Hotel home</Link><Link href="/rooms"><BedDouble /> Rooms & suites</Link><Link href="/#dining"><UtensilsCrossed /> Dining</Link><Link href="/location"><Compass /> Location</Link></nav><Link className="recovery-back" href="/"><ArrowLeft /> Return to Hotel Le&apos; Confidentiel</Link></div>
  </main>;
}
