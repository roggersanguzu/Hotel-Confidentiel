"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { LoaderCircle, Plus, ShieldCheck, UserRoundCheck, UserRoundX } from "lucide-react";

type Account = { _id: string; name: string; email: string; role: "superadmin" | "admin" | "guest"; isActive: boolean; createdAt: string };

export function UserManager({ currentUserId }: { currentUserId: string }) {
  const [users, setUsers] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    const response = await fetch("/api/admin/users");
    const data = await response.json();
    if (response.ok) setUsers(data); else setError(data.error);
    setLoading(false);
  }, []);
  useEffect(() => {
    // Initial server-backed account list hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);
  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const form = event.currentTarget;
    const response = await fetch("/api/admin/users", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    const data = await response.json();
    if (!response.ok) { setError(data.error); return; }
    form.reset(); await load();
  }
  async function toggle(user: Account) {
    const response = await fetch("/api/admin/users", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: user._id, isActive: !user.isActive }) });
    const data = await response.json();
    if (!response.ok) setError(data.error); else await load();
  }
  return <section className="user-manager">
    <form onSubmit={create}><div><ShieldCheck /><span><strong>Create internal account</strong><small>Only superadministrators can add hotel team members.</small></span></div><input name="name" placeholder="Full name" required /><input name="email" type="email" placeholder="Work email" required /><input name="password" type="password" minLength={10} placeholder="Temporary password" required /><select name="role"><option value="admin">Administrator</option><option value="superadmin">Superadministrator</option></select><button><Plus /> Create account</button></form>
    {error && <p className="manager-error" role="alert">{error}</p>}
    <div className="account-heading"><div><h2>All accounts</h2><p>{users.length} registered accounts</p></div><div><span>{users.filter(u => u.role === "guest").length} guests</span><span>{users.filter(u => u.role !== "guest").length} team</span></div></div>
    {loading ? <div className="manager-loading"><LoaderCircle /> Loading accounts…</div> : <div className="account-table">
      <div className="table-row table-head"><span>Person</span><span>Role</span><span>Status</span><span>Action</span></div>
      {users.map(user => <div className="table-row" key={user._id}><span><strong>{user.name}</strong><small>{user.email}</small></span><span className={`role ${user.role}`}>{user.role}</span><span className={user.isActive ? "status-active" : "status-suspended"}>{user.isActive ? "Active" : "Suspended"}</span><span>{user._id !== currentUserId && user.role !== "superadmin" ? <button onClick={() => toggle(user)}>{user.isActive ? <UserRoundX /> : <UserRoundCheck />}{user.isActive ? "Suspend" : "Restore"}</button> : <small>Protected</small>}</span></div>)}
    </div>}
  </section>;
}
