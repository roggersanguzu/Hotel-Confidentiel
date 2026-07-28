"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, ShieldCheck } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { publishedRooms } from "@/lib/hotel-data";

export function BookingForm() {
  const params = useSearchParams();
  const initial = publishedRooms.find(room => room.slug === params.get("room")) || publishedRooms[0];
  const [roomSlug, setRoomSlug] = useState(initial.slug);
  const [result, setResult] = useState<{ reference: string; totalUGX: number } | null>(null);
  const [error, setError] = useState("");
  const room = useMemo(() => publishedRooms.find(item => item.slug === roomSlug) || initial, [roomSlug, initial]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const response = await fetch("/api/booking-requests", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, guests: Number(data.guests) }) });
    const body = await response.json();
    if (!response.ok) { setError(body.error); return; }
    setResult(body);
  }
  return <main className="book-page"><section className="book-visual"><Image src={room.mediaUrl} alt={room.name} fill priority sizes="50vw" /><div /><Link href="/rooms"><ArrowLeft /> Return to rooms</Link><span><small>YOUR SELECTED STAY</small><h1>{room.name}</h1><strong>UGX {room.ugx.toLocaleString()} <i>per night</i></strong></span></section><section className="book-form-wrap">{result ? <div className="booking-success"><CheckCircle2 /><small>REQUEST RECEIVED</small><h2>Your stay begins here.</h2><p>Reference <strong>{result.reference}</strong></p><p>Indicative stay total: UGX {result.totalUGX.toLocaleString()}</p><span>Our reservations team will confirm availability, the final rate and payment instructions using your contact details.</span><Link href="/register">Create your guest account <ArrowRight /></Link></div> : <div><small>DIRECT BOOKING REQUEST</small><h2>Reserve your stay</h2><p>Send your preferred dates directly to the hotel team.</p><form onSubmit={submit}><label>Room category<select name="roomSlug" value={roomSlug} onChange={event => setRoomSlug(event.target.value)}>{publishedRooms.map(item => <option value={item.slug} key={item.slug}>{item.name} · UGX {item.ugx.toLocaleString()}</option>)}</select></label><div className="date-row"><label>Check in<div><CalendarDays /><input name="checkIn" type="date" required /></div></label><label>Check out<div><CalendarDays /><input name="checkOut" type="date" required /></div></label></div><label>Guests<select name="guests">{Array.from({ length: room.maxGuests }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1} guest{index ? "s" : ""}</option>)}</select></label><label>Full name<input name="guestName" required /></label><label>Email address<input name="email" type="email" required /></label><label>Telephone<input name="phone" type="tel" required /></label>{error && <p className="booking-error">{error}</p>}<button>Send booking request <ArrowRight /></button></form><footer><ShieldCheck /> No payment is taken until availability and the rate are confirmed.</footer></div>}</section></main>;
}
