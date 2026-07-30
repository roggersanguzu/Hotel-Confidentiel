import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight, BedDouble, BellRing, CalendarCheck, Check, ChevronRight, Circle,
  ClipboardCheck, Compass, ConciergeBell, CreditCard, DoorOpen, KeyRound,
  Lightbulb, MapPin, Plane, ShieldCheck, ShoppingBag, Sparkles, Thermometer,
  UtensilsCrossed, Waves,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Reservation } from "@/models/Reservation";
import { CheckIn } from "@/models/CheckIn";
import { Order } from "@/models/Order";
import { ServiceRequest } from "@/models/ServiceRequest";
import { ShuttleTrip } from "@/models/ShuttleTrip";
import "./journey.css";

export const metadata = { title: "My Journey" };

const roomNames: Record<string, string> = {
  "penthouse": "Penthouse", "presidential-suite": "Presidential Suite",
  "executive-suite": "Executive Suite", "double-deluxe": "Double Deluxe",
  "deluxe-suite": "Deluxe Suite", "suite-room": "Suite Room",
};

function shortDate(value?: Date) {
  return value ? new Intl.DateTimeFormat("en-UG", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value)) : "To be confirmed";
}

function shortTime(value?: Date) {
  return value ? new Intl.DateTimeFormat("en-UG", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Kampala" }).format(new Date(value)) : "";
}

export default async function GuestJourneyPage() {
  const user = await getSession();
  if (!user) redirect("/login");
  if (user.role !== "guest") redirect("/dashboard");
  await connectToDatabase();

  const reservation = await Reservation.findOne({
    guest: user.id,
    status: { $in: ["pending", "confirmed", "checked-in"] },
  }).sort({ checkIn: 1 }).lean();
  const reservationId = reservation?._id;
  const [checkIn, shuttle, order, requests] = await Promise.all([
    reservationId ? CheckIn.findOne({ reservation: reservationId }).lean() : null,
    ShuttleTrip.findOne({ guest: user.id, status: { $nin: ["completed", "cancelled"] } }).sort({ scheduledAt: 1 }).lean(),
    Order.findOne({ guest: user.id }).sort({ createdAt: -1 }).lean(),
    ServiceRequest.find({ guest: user.id }).sort({ createdAt: -1 }).limit(3).lean(),
  ]);

  const hasStay = Boolean(reservation);
  const checkedIn = reservation?.status === "checked-in";
  const checkInReady = checkIn?.status === "submitted" || checkIn?.status === "verified";
  const stage = !hasStay ? 0 : reservation.status === "pending" ? 1 : !checkInReady ? 2 : checkedIn ? 4 : 3;
  const firstName = user.name.split(" ")[0];
  const nextAction = !hasStay
    ? { eyebrow: "YOUR NEXT JOURNEY", title: "Arua is ready when you are.", copy: "Choose a room and begin a stay shaped around you.", href: "/rooms", action: "Find your room", Icon: BedDouble }
    : reservation.status === "pending"
      ? { eyebrow: "REQUEST RECEIVED", title: "Your stay is taking shape.", copy: `The hotel team is reviewing reservation ${reservation.reference}. You can set your preferences while it is confirmed.`, href: "/dashboard/guest/preferences", action: "Shape my stay", Icon: Sparkles }
      : !checkInReady
        ? { eyebrow: "READY BEFORE ARRIVAL", title: "Skip the reception paperwork.", copy: "Complete your arrival details securely now and settle in sooner.", href: "/dashboard/operations/check-ins", action: "Complete check-in", Icon: ClipboardCheck }
        : checkedIn
          ? { eyebrow: "YOU ARE HOME", title: `Welcome in, ${firstName}.`, copy: "Dining, requests and your concierge are one touch away throughout your stay.", href: "/dashboard/guest/services", action: "Request a service", Icon: DoorOpen }
          : { eyebrow: "ARRIVAL READY", title: "Everything is prepared.", copy: "Your digital check-in is with the hotel team. Review your transfer or ask the concierge what to expect.", href: "/dashboard/operations/concierge", action: "Talk to concierge", Icon: ShieldCheck };
  const NextIcon = nextAction.Icon;

  const steps = [
    ["Book", CalendarCheck], ["Personalise", Sparkles], ["Check in", ClipboardCheck],
    ["Arrive", MapPin], ["Enjoy", DoorOpen],
  ] as const;
  const itinerary = [
    reservation && { label: "Stay", title: `${roomNames[reservation.roomSlug] || reservation.roomSlug}`, meta: `${shortDate(reservation.checkIn)} — ${shortDate(reservation.checkOut)}`, status: reservation.status, Icon: BedDouble },
    shuttle && { label: "Transfer", title: `${shuttle.pickup || "Pickup"} to ${shuttle.destination || "Hotel Le' Confidentiel"}`, meta: `${shortDate(shuttle.scheduledAt)} ${shortTime(shuttle.scheduledAt)}`, status: shuttle.status, Icon: Plane },
    checkIn && { label: "Arrival", title: "Digital check-in", meta: checkIn.arrivalTime ? `${shortDate(checkIn.arrivalTime)} ${shortTime(checkIn.arrivalTime)}` : "Arrival time not set", status: checkIn.status, Icon: ClipboardCheck },
    order && { label: "Dining", title: `${order.items?.length || 0} item room-service order`, meta: `UGX ${Number(order.totalUGX || 0).toLocaleString("en-UG")}`, status: order.status, Icon: UtensilsCrossed },
  ].filter(Boolean) as { label: string; title: string; meta: string; status: string; Icon: typeof BedDouble }[];

  return <main className="journey-page">
    <section className="journey-hero">
      <div className="journey-orbit" aria-hidden="true"><span /><span /><span /></div>
      <div className="journey-hero-copy"><small>{nextAction.eyebrow}</small><h1>{nextAction.title}</h1><p>{nextAction.copy}</p><Link href={nextAction.href}>{nextAction.action} <ArrowRight /></Link></div>
      <div className="next-action-emblem"><NextIcon /><span>NEXT BEST<br />ACTION</span></div>
    </section>

    <section className="journey-progress" aria-label="Stay journey progress">
      {steps.map(([label, Icon], index) => <div className={index <= stage ? "complete" : ""} key={label}><span>{index < stage ? <Check /> : <Icon />}</span><small>0{index + 1}</small><strong>{label}</strong></div>)}
    </section>

    <div className="journey-grid">
      <section className="itinerary-panel">
        <header><div><small>LIVE ITINERARY</small><h2>Your stay, in one view.</h2></div><Compass /></header>
        {itinerary.length ? <div className="itinerary-line">{itinerary.map(({ label, title, meta, status, Icon }) => <article key={`${label}-${title}`}><i><Icon /></i><div><small>{label}</small><strong>{title}</strong><p>{meta}</p></div><span>{status}</span></article>)}</div> : <div className="empty-journey"><Compass /><h3>No itinerary yet</h3><p>Book a room to unlock a personalised arrival plan, transfer schedule and live stay timeline.</p><Link href="/book">Begin a booking <ArrowRight /></Link></div>}
        {requests.length > 0 && <footer><span><BellRing /> {requests.filter(item => !["resolved", "closed"].includes(item.status)).length} active service updates</span><Link href="/dashboard/guest/services">View timeline <ChevronRight /></Link></footer>}
      </section>

      <aside className="proactive-concierge">
        <div><ConciergeBell /><span>CONFIDENTIEL CONCIERGE</span></div>
        <h2>{hasStay ? "May I prepare something before you arrive?" : "Planning a visit to West Nile?"}</h2>
        <p>{hasStay ? "I can help arrange your airport pickup, explain your room, suggest a dinner plan or prepare a local itinerary around your dates." : "Tell me your travel purpose and I can recommend a room, dining plan and places to experience around Arua."}</p>
        <div className="concierge-prompts">
          <Link href="/dashboard/operations/concierge?prompt=Build%20my%20Arua%20itinerary">Build my Arua itinerary <ArrowRight /></Link>
          <Link href="/dashboard/operations/concierge?prompt=Arrange%20my%20airport%20pickup">Plan airport pickup <ArrowRight /></Link>
          <Link href="/dashboard/operations/concierge?prompt=Recommend%20a%20dinner">Recommend dinner <ArrowRight /></Link>
        </div>
      </aside>
    </div>

    <section className="experience-market">
      <header><div><small>EXPERIENCE MARKETPLACE</small><h2>Build more than a stay.</h2></div><p>Reserve the details around your room from one place.</p></header>
      <div>
        {[
          [UtensilsCrossed, "Dining", "24-hour restaurant and room service", "/dashboard/operations/orders"],
          [Plane, "Airport transfer", "Pickup and drop-off around your schedule", "/dashboard/operations/shuttle"],
          [Waves, "Wellness", "Pool, gym, sauna and restoration", "/dashboard/guest/services"],
          [ShoppingBag, "Guest services", "Laundry, housekeeping and personal requests", "/dashboard/guest/services"],
        ].map(([Icon, title, copy, href]) => {
          const ItemIcon = Icon as typeof Waves;
          return <Link href={href as string} key={title as string}><ItemIcon /><span><strong>{title as string}</strong><small>{copy as string}</small></span><ArrowRight /></Link>;
        })}
      </div>
    </section>

    <section className="connected-stay">
      <div className="connected-copy"><small>CONNECTED ROOM READINESS</small><h2>Your room,<br /><em>on your terms.</em></h2><p>This interface is ready to connect to certified hotel room hardware. Controls remain safely locked until an equipped room is assigned—no simulated device actions.</p><span><ShieldCheck /> Hardware-gated for guest safety</span></div>
      <div className="room-control-preview" aria-label="Connected room controls preview">
        {[
          [KeyRound, "Digital key", "Requires compatible lock"],
          [Thermometer, "Climate", "Requires room controller"],
          [Lightbulb, "Lighting", "Requires smart switches"],
          [BellRing, "Do not disturb", "Requires room integration"],
        ].map(([Icon, label, state]) => {
          const ControlIcon = Icon as typeof KeyRound;
          return <button disabled key={label as string}><ControlIcon /><span><strong>{label as string}</strong><small>{state as string}</small></span><Circle /></button>;
        })}
      </div>
    </section>

    <section className="journey-actions">
      <Link href="/dashboard/operations/payments"><CreditCard /><span><strong>Payments & receipts</strong><small>Review your stay account</small></span><ChevronRight /></Link>
      <Link href="/dashboard/guest/services"><BellRing /><span><strong>How is your stay?</strong><small>Share feedback while we can act</small></span><ChevronRight /></Link>
      <Link href="/stay-blueprint"><Sparkles /><span><strong>Remember what you love</strong><small>Save preferences for your next visit</small></span><ChevronRight /></Link>
    </section>
  </main>;
}
