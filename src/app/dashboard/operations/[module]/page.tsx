import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, CalendarCheck, ClipboardCheck, ConciergeBell, CreditCard, HeartHandshake, MessageSquareText, Sparkles, Truck, Users, Utensils, Wrench } from "lucide-react";
import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Reservation } from "@/models/Reservation";
import { CheckIn } from "@/models/CheckIn";
import { Order } from "@/models/Order";
import { Payment } from "@/models/Payment";
import { EventBooking } from "@/models/EventBooking";
import { ServiceRequest } from "@/models/ServiceRequest";
import { ShuttleTrip } from "@/models/ShuttleTrip";
import { GuestPreference } from "@/models/GuestPreference";
import { OperationsClient } from "./operations-client";
import "./operations.css";
import "./event-inbox.css";
import "./blueprints.css";

const modules = {
  reservations: { title: "Reservations", description: "Bookings, arrivals and accommodation status.", icon: CalendarCheck },
  "check-ins": { title: "Digital check-in", description: "Contactless arrival submissions and identity verification.", icon: ClipboardCheck },
  orders: { title: "Dining orders", description: "Live restaurant, pool and room-service requests.", icon: Utensils },
  concierge: { title: "AI Concierge", description: "Intelligent guest assistance powered through OpenRouter.", icon: ConciergeBell },
  payments: { title: "Payments & revenue", description: "Transactions, payment methods, invoices and receipts.", icon: CreditCard },
  events: { title: "Events & conferences", description: "Inquiries, proposals, venues and confirmed functions.", icon: Users },
  housekeeping: { title: "Housekeeping", description: "Guest cleaning requests and room-readiness workflow.", icon: Sparkles },
  maintenance: { title: "Maintenance", description: "Property issues, priorities, assignments and resolution.", icon: Wrench },
  feedback: { title: "Guest feedback", description: "Mid-stay feedback, satisfaction and service recovery.", icon: MessageSquareText },
  shuttle: { title: "Airport shuttle", description: "Transfer requests, driver assignments and trip status.", icon: Truck },
  blueprints: { title: "Stay blueprints", description: "Guest-controlled arrival, sleep, sensory and privacy signals.", icon: HeartHandshake },
};

export async function generateMetadata({ params }: { params: Promise<{ module: string }> }): Promise<Metadata> {
  const { module } = await params;
  const meta = modules[module as keyof typeof modules];
  return { title: meta?.title || "Hotel Operations" };
}

export default async function OperationsPage({ params, searchParams }: { params: Promise<{ module: string }>; searchParams: Promise<{ prompt?: string }> }) {
  const session = await getSession();
  if (!session) redirect("/login");
  const { module } = await params;
  const { prompt = "" } = await searchParams;
  const aliases: Record<string, string> = { bookings: "reservations", checkin: "check-ins", dining: "orders", "airport-pickup": "shuttle", "stay-blueprints": "blueprints" };
  if (aliases[module]) redirect(`/dashboard/operations/${aliases[module]}`);
  const meta = modules[module as keyof typeof modules];
  if (!meta) notFound();
  const admin = session.role !== "guest";
  const scope = admin ? {} : { guest: session.id };
  let records: Record<string, unknown>[] = [];
  if (module !== "concierge") {
    await connectToDatabase();
    if (module === "reservations") records = await Reservation.find(scope).sort({ createdAt: -1 }).limit(100).lean();
    if (module === "check-ins") records = await CheckIn.find(scope).populate("reservation").sort({ createdAt: -1 }).limit(100).lean();
    if (module === "orders") records = await Order.find(scope).sort({ createdAt: -1 }).limit(100).lean();
    if (module === "payments") records = await Payment.find(scope).sort({ createdAt: -1 }).limit(100).lean();
    if (module === "events") records = await EventBooking.find(admin ? {} : { client: session.id }).sort({ createdAt: -1 }).limit(100).lean();
    if (["housekeeping", "maintenance", "feedback"].includes(module)) records = await ServiceRequest.find({ ...scope, category: module === "feedback" ? "feedback" : module }).sort({ createdAt: -1 }).limit(100).lean();
    if (module === "shuttle") records = await ShuttleTrip.find(scope).sort({ createdAt: -1 }).limit(100).lean();
    if (module === "blueprints") records = await GuestPreference.find(scope).populate("guest", "name email").sort({ updatedAt: -1 }).limit(100).lean();
    records = JSON.parse(JSON.stringify(records));
  }
  const Icon = meta.icon;
  return <main className="operations-page">
    <header><Link href="/dashboard"><ArrowLeft /> Dashboard</Link><div className="operation-icon"><Icon /></div><div><small>{admin ? "LIVE HOTEL OPERATIONS" : "MY CONFIDENTIEL"}</small><h1>{meta.title}</h1><p>{meta.description}</p></div><span className="live-pill"><i /> Live</span></header>
    <OperationsClient module={module} initialRecords={records} admin={admin} initialPrompt={prompt.slice(0, 240)} />
  </main>;
}
