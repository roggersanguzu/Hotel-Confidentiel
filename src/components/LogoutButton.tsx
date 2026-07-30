"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function logout() {
    if (busy) return;
    setBusy(true);
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
        redirect: "follow",
      });
      if (!response.ok) throw new Error("Logout failed");
      router.replace("/");
      router.refresh();
    } catch {
      // The route also supports a standards-compliant 303 form fallback.
      window.location.assign("/");
    }
  }

  return <button type="button" onClick={logout} disabled={busy} aria-busy={busy}><LogOut /> {busy ? "Signing out…" : "Sign out"}</button>;
}
