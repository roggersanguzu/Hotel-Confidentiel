"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LockKeyhole, Mail, Phone, UserRound } from "lucide-react";
import { BackLink } from "@/components/BackLink";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import "../login/login.css";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const response = await fetch("/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const result = await response.json();
    if (!response.ok) { setError(result.error); setLoading(false); return; }
    form.reset();
    sessionStorage.setItem("account-created", result.name || "Guest");
    router.replace("/login?welcome=1");
  }
  return <main className="login-page register-page">
    <section className="login-visual"><Image src="/images/rooms/executive.jpg" alt="Executive room at Hotel Le' Confidentiel" fill priority sizes="55vw" /><div className="login-shade" /><BackLink fallback="/">Return to hotel</BackLink><div><p>YOUR CONFIDENTIEL JOURNEY</p><h1>Make every stay<br /><em>feel like yours.</em></h1><span>Save preferences, manage reservations and enjoy a more personal welcome.</span></div></section>
    <section className="login-form-wrap">
      <Image src="/images/brand/logo.png" alt="Hotel Le' Confidentiel" width={170} height={95} loading="eager" fetchPriority="high" style={{ width: 170, height: "auto" }} />
      <div className="login-form register-form">
        <BackLink className="form-back" fallback="/login">Back to sign in</BackLink>
        <small>CREATE A GUEST ACCOUNT</small><h2>Join us</h2><p>Registration is for hotel guests. Team accounts are managed internally.</p>
        <form onSubmit={submit}>
          <label>Full name<div><UserRound /><input name="name" required autoComplete="name" /></div></label>
          <label>Email address<div><Mail /><input name="email" type="email" required autoComplete="email" /></div></label>
          <label>Telephone <span className="optional">(optional)</span><div><Phone /><input name="phone" type="tel" autoComplete="tel" /></div></label>
          <label>Password<div><LockKeyhole /><input name="password" type="password" required minLength={8} autoComplete="new-password" /></div></label>
          <p className="password-hint">Use at least 8 characters with uppercase, lowercase and a number.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="login-submit" disabled={loading}>{loading ? "Creating account…" : "Create guest account"} <ArrowRight /></button>
        </form>
        <p className="login-help">Already registered? <Link href="/login">Sign in</Link></p>
      </div>
    </section>
  </main>;
}
