import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EventRequestForm } from "./request-form";
import "./request.css";

export const metadata: Metadata = { title: "Plan an Event | Hotel Le' Confidentiel", description: "Request a tailored conference, wedding or private dining proposal in Arua." };

export default async function EventRequestPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const initialType = ["conference", "wedding", "private-dining"].includes(type || "") ? type! : "conference";
  return <main className="event-request-page">
    <aside><Link href="/#events"><ArrowLeft /> Hotel home</Link><div><small>GATHER AT LE&apos; CONFIDENTIEL</small><h1>Let&apos;s create<br /><em>something memorable.</em></h1><p>Share the shape of your occasion. Our events team will review your request and respond using your preferred contact method.</p></div><dl><div><dt>Conference</dt><dd>Focused meetings and large-scale gatherings</dd></div><div><dt>Wedding</dt><dd>Thoughtful planning for your defining day</dd></div><div><dt>Private dining</dt><dd>Intimate celebrations with tailored service</dd></div></dl></aside>
    <EventRequestForm initialType={initialType} />
  </main>;
}
