"use client";

import { FormEvent, useEffect, useState } from "react";
import { Check, Eye, EyeOff, LoaderCircle, LockKeyhole, Save, ShieldCheck, UserRound } from "lucide-react";

type Profile = { name?: string; email?: string; phone?: string; role?: string };
export function ProfileClient() {
  const [profile, setProfile] = useState<Profile>({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [show, setShow] = useState(false);
  useEffect(() => { fetch("/api/profile").then(r => r.json()).then(data => { setProfile(data); setLoading(false); }); }, []);
  async function updateProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setMessage(null);
    const payload = { action: "profile", ...Object.fromEntries(new FormData(event.currentTarget)) };
    const response = await fetch("/api/profile", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const data = await response.json(); setMessage({ type: response.ok ? "ok" : "error", text: response.ok ? "Profile updated successfully." : data.error });
  }
  async function updatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setMessage(null);
    const form = event.currentTarget; const data = Object.fromEntries(new FormData(form));
    if (data.newPassword !== data.confirmPassword) { setMessage({ type: "error", text: "The new passwords do not match." }); return; }
    const response = await fetch("/api/profile", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "password", currentPassword: data.currentPassword, newPassword: data.newPassword }) });
    const result = await response.json(); setMessage({ type: response.ok ? "ok" : "error", text: response.ok ? "Password changed securely." : result.error }); if (response.ok) form.reset();
  }
  if (loading) return <div className="profile-loading"><LoaderCircle /> Loading your account…</div>;
  return <section className="profile-grid">
    {message && <p className={`profile-message ${message.type}`} role="alert">{message.type === "ok" && <Check />}{message.text}</p>}
    <form onSubmit={updateProfile}><div className="profile-form-title"><UserRound /><span><small>PERSONAL DETAILS</small><h2>How we know you</h2></span></div><label>Full name<input name="name" defaultValue={profile.name} required /></label><label>Email address<input name="email" type="email" defaultValue={profile.email} required /></label><label>Telephone<input name="phone" type="tel" defaultValue={profile.phone} /></label><label>Account role<input value={profile.role} disabled /></label><button><Save /> Save details</button></form>
    <form onSubmit={updatePassword}><div className="profile-form-title"><LockKeyhole /><span><small>ACCOUNT SECURITY</small><h2>Change password</h2></span></div><label>Current password<input name="currentPassword" type={show ? "text" : "password"} required minLength={8} /></label><label>New password<input name="newPassword" type={show ? "text" : "password"} required minLength={8} /></label><label>Confirm new password<input name="confirmPassword" type={show ? "text" : "password"} required minLength={8} /></label><button className="show-password" type="button" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}{show ? "Hide passwords" : "Show passwords"}</button><p>Use uppercase, lowercase, a number, and at least eight characters.</p><button><ShieldCheck /> Update password</button></form>
  </section>;
}
