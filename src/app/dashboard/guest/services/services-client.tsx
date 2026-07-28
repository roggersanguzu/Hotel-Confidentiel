"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type RequestItem = { _id: string; reference: string; title: string; category: string; status: string; priority: string };
export function ServicesClient() {
  const [items, setItems] = useState<RequestItem[]>([]);
  const [sent, setSent] = useState(false);
  const load = () => fetch("/api/service-requests").then(r => r.json()).then(setItems);
  useEffect(() => { void load(); }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form = event.currentTarget;
    const response = await fetch("/api/service-requests", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    if (response.ok) { form.reset(); setSent(true); await load(); }
  }
  return <section className="services-layout"><form onSubmit={submit}><small>NEW REQUEST</small><h2>How may we help?</h2><label>Service<select name="category"><option value="housekeeping">Housekeeping</option><option value="maintenance">Maintenance</option><option value="concierge">Concierge</option><option value="transport">Transport</option><option value="feedback">Feedback</option></select></label><label>Request title<input name="title" required /></label><label>Details<textarea name="description" rows={5} /></label><label>Priority<select name="priority"><option value="normal">Normal</option><option value="high">High</option><option value="urgent">Urgent</option><option value="low">Low</option></select></label><button>Send request <ArrowRight /></button>{sent && <p><CheckCircle2 /> Request sent to the hotel team</p>}</form><div className="request-history"><small>REQUEST HISTORY</small><h2>Your service timeline</h2>{items.length ? items.map(item => <article key={item._id}><span>{item.reference}</span><div><strong>{item.title}</strong><small>{item.category} · {item.priority}</small></div><b>{item.status}</b></article>) : <p>No requests yet. The hotel team is ready whenever you need us.</p>}</div></section>;
}
