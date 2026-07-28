"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export function EventRequestForm({ initialType }: { initialType: string }) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ reference?: string; error?: string }>({});
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setResult({});
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const response = await fetch("/api/event-requests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
    const body = await response.json();
    setResult(response.ok ? { reference: body.reference } : { error: body.error }); setBusy(false);
    if (response.ok) event.currentTarget.reset();
  }
  if (result.reference) return <section className="event-success"><CheckCircle2 /><small>REQUEST RECEIVED</small><h2>Thank you.</h2><p>Your planning reference is <strong>{result.reference}</strong>. The hotel team can now review your requirements and contact you directly.</p><Link href="/#events">Return to the hotel</Link></section>;
  return <section className="event-form-wrap"><div className="form-heading"><small>REQUEST DETAILS</small><h2>Tell us about your occasion</h2><p>Fields marked by your browser as required must be completed.</p></div><form onSubmit={submit}>
    <div><label>Full name<input name="contactName" required autoComplete="name" /></label><label>Email address<input name="email" type="email" required autoComplete="email" /></label></div>
    <div><label>Telephone<input name="phone" type="tel" required autoComplete="tel" placeholder="+256..." /></label><label>Preferred reply<select name="preferredContact"><option value="phone">Telephone call</option><option value="email">Email</option><option value="whatsapp">WhatsApp</option></select></label></div>
    <div><label>Occasion<select name="eventType" defaultValue={initialType}><option value="conference">Conference</option><option value="wedding">Wedding</option><option value="private-dining">Private dining</option><option value="workshop">Workshop</option><option value="exhibition">Exhibition</option><option value="other">Other event</option></select></label><label>Preferred date<input name="eventDate" type="date" required /></label></div>
    <label>Expected guests<input name="attendees" type="number" min="1" max="5000" required /></label>
    <label>Your vision<textarea name="requirements" minLength={10} maxLength={3000} required placeholder="Tell us about the format, catering, room layout, accommodation or any special details." /></label>
    {result.error && <p className="event-error">{result.error}</p>}<button disabled={busy}>{busy ? "Sending request..." : "Send proposal request"} <ArrowRight /></button>
  </form></section>;
}
