"use client";

import { FormEvent, useEffect, useState } from "react";
import { Check, LoaderCircle, Save } from "lucide-react";

export function PreferenceForm() {
  const [data, setData] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  useEffect(() => { fetch("/api/preferences").then(r => r.json()).then(value => { setData(value); setLoading(false); }); }, []);
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaved(false);
    const form = new FormData(event.currentTarget);
    const payload = {
      bedArrangement: form.get("bedArrangement"), pillowPreference: form.get("pillowPreference"),
      roomTemperature: Number(form.get("roomTemperature")), housekeepingSchedule: form.get("housekeepingSchedule"),
      communicationChannel: form.get("communicationChannel"), airportPickup: form.get("airportPickup") === "on",
      dietaryRequirements: String(form.get("dietaryRequirements") || "").split(",").map(v => v.trim()).filter(Boolean),
      allergies: String(form.get("allergies") || "").split(",").map(v => v.trim()).filter(Boolean),
      accessibilityRequirements: String(form.get("accessibilityRequirements") || "").split(",").map(v => v.trim()).filter(Boolean),
      minibarPreferences: [],
    };
    const response = await fetch("/api/preferences", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (response.ok) setSaved(true);
  }
  if (loading) return <div className="feature-loading"><LoaderCircle /> Preparing your preferences…</div>;
  return <form className="preference-form" onSubmit={save}>
    <div className="form-section"><span>01</span><div><small>ROOM COMFORT</small><h2>Sleep beautifully</h2><p>Your preferred room atmosphere, prepared before arrival.</p></div></div>
    <label>Bed arrangement<select name="bedArrangement" defaultValue={String(data.bedArrangement || "")}><option value="">No preference</option><option>King bed</option><option>Twin beds</option><option>Extra bed requested</option></select></label>
    <label>Pillow preference<select name="pillowPreference" defaultValue={String(data.pillowPreference || "")}><option value="">No preference</option><option>Soft</option><option>Medium</option><option>Firm</option><option>Hypoallergenic</option></select></label>
    <label>Room temperature<input name="roomTemperature" type="number" min="16" max="30" defaultValue={String(data.roomTemperature || 22)} /></label>
    <label>Housekeeping schedule<select name="housekeepingSchedule" defaultValue={String(data.housekeepingSchedule || "")}><option value="">Standard schedule</option><option>Morning</option><option>Afternoon</option><option>On request only</option></select></label>
    <div className="form-section full-row"><span>02</span><div><small>WELLBEING & ACCESS</small><h2>Thoughtful details</h2><p>Separate multiple requirements with commas.</p></div></div>
    <label>Dietary requirements<input name="dietaryRequirements" defaultValue={(data.dietaryRequirements as string[] || []).join(", ")} placeholder="Vegetarian, halal…" /></label>
    <label>Allergies<input name="allergies" defaultValue={(data.allergies as string[] || []).join(", ")} /></label>
    <label>Accessibility requirements<input name="accessibilityRequirements" defaultValue={(data.accessibilityRequirements as string[] || []).join(", ")} /></label>
    <label>Preferred contact<select name="communicationChannel" defaultValue={String(data.communicationChannel || "email")}><option value="email">Email</option><option value="whatsapp">WhatsApp</option><option value="sms">SMS</option></select></label>
    <label className="check-label"><input name="airportPickup" type="checkbox" defaultChecked={Boolean(data.airportPickup)} /> I usually require airport pickup</label>
    <button className="save-preferences"><Save /> Save my preferences</button>{saved && <p className="save-success"><Check /> Preferences saved</p>}
  </form>;
}
