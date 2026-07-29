import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CarFront, Clock3, MapPin, Navigation, Phone, Plane, Route, ShieldCheck } from "lucide-react";
import { BackLink } from "@/components/BackLink";
import "./location.css";

export const metadata: Metadata = {
  title: "Location, Map & Directions",
  description: "Find Hotel Le' Confidentiel on Pakwach Road in Eruba, Arua, with live routes from Arua City and Arua Airport.",
  alternates: { canonical: "/location" },
  openGraph: { title: "Find Hotel Le' Confidentiel in Arua", description: "Official map and live directions from Arua City and Arua Airport.", url: "/location" },
};

const destination = "2.9577257,30.9167005";
const cityRoute = `https://www.google.com/maps/dir/?api=1&origin=Arua+City%2C+Uganda&destination=${destination}&travelmode=driving`;
const airportRoute = `https://www.google.com/maps/dir/?api=1&origin=Arua+Airport%2C+Uganda&destination=${destination}&travelmode=driving`;
const mapEmbed = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.5033945672867!2d30.916700499999997!3d2.9577256999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x176e61a523e669cf%3A0x9e049ccf3f38eec3!2sL%27Hotel+Le+Confidentiel!5e0!3m2!1sen!2sug!4v1699273332928!5m2!1sen!2sug";

export default function LocationPage() {
  return <main className="location-page">
    <header><BackLink fallback="/">Hotel home</BackLink><div><small>PAKWACH ROAD · ERUBA · ARUA</small><h1>Your route to<br /><em>Le&apos; Confidentiel.</em></h1><p>Located along Pakwach Road in Eruba, approximately ten minutes from Arua City centre. Open the live route that matches your arrival point and let Google Maps provide current turns and traffic conditions.</p></div><div className="location-contact"><MapPin /><span><strong>2.9577257° N</strong><small>30.9167005° E</small></span></div></header>
    <section className="map-layout" id="routes"><div className="hotel-map"><iframe src={mapEmbed} title="Official map of Hotel Le' Confidentiel, Arua" loading="eager" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><span><ShieldCheck /> Verified hotel location</span></div><aside><small>CHOOSE YOUR STARTING POINT</small><h2>Arrive with<br />confidence.</h2>
      <article><span><Navigation /></span><div><small>FROM</small><h3>Arua City centre</h3><p>A short drive toward Eruba along the Pakwach Road corridor. Use live navigation for the current route.</p><a href={cityRoute} target="_blank" rel="noreferrer">Start city route <ArrowRight /></a></div></article>
      <article><span><Plane /></span><div><small>FROM</small><h3>Arua Airport</h3><p>Open turn-by-turn directions directly from Arua Airport to the hotel entrance.</p><a href={airportRoute} target="_blank" rel="noreferrer">Start airport route <ArrowRight /></a></div></article>
    </aside></section>
    <section className="arrival-strip"><article><Clock3 /><span><small>HOTEL ACCESS</small><strong>Open 24 hours</strong></span></article><article><CarFront /><span><small>AIRPORT ARRIVAL</small><strong>Shuttle available on request</strong></span></article><article><Route /><span><small>LANDMARK</small><strong>Pakwach Road, Eruba</strong></span></article><article><Phone /><span><small>ARRIVAL SUPPORT</small><strong>+256 708 808 182</strong></span></article></section>
    <footer><div><small>PLAN AHEAD</small><h2>Would you prefer<br /><em>a hotel pickup?</em></h2></div><p>The hotel publishes airport pickup and drop-off as an available service for an affordable fee. Request it through your guest account or speak with reservations before travelling.</p><Link href="/register">Create a guest account <ArrowRight /></Link></footer>
  </main>;
}
