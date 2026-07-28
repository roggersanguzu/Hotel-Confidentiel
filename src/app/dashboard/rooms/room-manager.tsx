"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { BedDouble, Box, CirclePlus, ExternalLink, Image as ImageIcon, LoaderCircle, Save, Trash2, X } from "lucide-react";

type Status = "available" | "occupied" | "cleaning" | "maintenance" | "out-of-service";
type ManagedRoom = {
  _id: string; name: string; categorySlug: string; unitCode: string; floor?: string; priceUGX: number; priceUSD?: number;
  maxGuests: number; status: Status; published: boolean; active: boolean;
  media?: { url: string }[]; panorama?: { url: string; type: string };
};
const categories = [
  ["penthouse", "Penthouse", 7500000, 2000, 3], ["presidential-suite", "Presidential Suite Room", 1000000, 300, 2],
  ["executive-suite", "Executive Suite Room", 560000, 155, 2], ["double-deluxe", "Double Deluxe Suite Room", 410000, 122, 2],
  ["deluxe-suite", "Deluxe Suite Room", 310000, 92, 2], ["suite-room", "Suite Room", 210000, 62, 2],
] as const;
const statuses: Status[] = ["available", "occupied", "cleaning", "maintenance", "out-of-service"];

export function RoomManager({ superadmin }: { superadmin: boolean }) {
  const [rooms, setRooms] = useState<ManagedRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [filter, setFilter] = useState("all");
  const load = useCallback(async () => {
    setLoading(true);
    const response = await fetch("/api/admin/rooms");
    const data = await response.json();
    setRooms(Array.isArray(data) ? data : []);
    if (!response.ok) setNotice(data.error || "Unable to load room inventory.");
    setLoading(false);
  }, []);
  // The request resolves asynchronously and hydrates the protected inventory view.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { void load(); }, [load]);
  const counts = useMemo(() => Object.fromEntries(statuses.map(status => [status, rooms.filter(room => room.status === status).length])), [rooms]);
  const visible = filter === "all" ? rooms : rooms.filter(room => room.status === filter || room.categorySlug === filter);

  async function changeStatus(room: ManagedRoom, status: Status) {
    const response = await fetch("/api/admin/rooms", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: room._id, status }) });
    const data = await response.json();
    if (response.ok) setRooms(items => items.map(item => item._id === room._id ? data : item));
    else setNotice(data.error);
  }
  async function remove(room: ManagedRoom) {
    if (!confirm(`Remove ${room.unitCode} from managed inventory?`)) return;
    const response = await fetch(`/api/admin/rooms?id=${room._id}`, { method: "DELETE" });
    if (response.ok) setRooms(items => items.filter(item => item._id !== room._id));
  }
  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const category = categories.find(item => item[0] === form.get("category")) || categories[5];
    const mediaUrl = String(form.get("mediaUrl") || "").trim();
    const panoramaUrl = String(form.get("panoramaUrl") || "").trim();
    const payload = {
      categorySlug: category[0], name: category[1], unitCode: form.get("unitCode"), floor: form.get("floor"),
      priceUGX: category[2], priceUSD: category[3], maxGuests: category[4],
      description: `Managed ${category[1]} inventory unit.`, amenities: ["Breakfast included", "High-speed Wi-Fi", "Air conditioning"],
      media: mediaUrl ? [{ url: mediaUrl, resourceType: "image" }] : [],
      panorama: panoramaUrl ? { url: panoramaUrl, type: form.get("panoramaType") } : null,
      status: form.get("status"), published: true, active: true,
    };
    const response = await fetch("/api/admin/rooms", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    const data = await response.json();
    if (response.ok) { setRooms(items => [...items, data]); setShowCreate(false); setNotice("Room added to managed inventory."); }
    else setNotice(data.error);
  }

  return <section className="room-control">
    <div className="inventory-kpis">
      <article><BedDouble /><span><small>Managed units</small><strong>{rooms.length}</strong></span></article>
      <article><i className="available" /><span><small>Ready to sell</small><strong>{counts.available || 0}</strong></span></article>
      <article><i className="occupied" /><span><small>Occupied</small><strong>{counts.occupied || 0}</strong></span></article>
      <article><i className="attention" /><span><small>Needs attention</small><strong>{(counts.cleaning || 0) + (counts.maintenance || 0) + (counts["out-of-service"] || 0)}</strong></span></article>
    </div>
    <div className="inventory-toolbar"><div><select value={filter} onChange={event => setFilter(event.target.value)}><option value="all">All inventory</option>{statuses.map(status => <option key={status} value={status}>{status}</option>)}{categories.map(category => <option key={category[0]} value={category[0]}>{category[1]}</option>)}</select><span>{visible.length} records</span></div>{superadmin && <button onClick={() => setShowCreate(true)}><CirclePlus /> Add room unit</button>}</div>
    {notice && <button className="inventory-notice" onClick={() => setNotice("")}>{notice}<X /></button>}
    {loading ? <div className="inventory-empty"><LoaderCircle className="spin" /> Loading live inventory</div> : visible.length === 0 ? <div className="inventory-empty"><Box /><h2>No managed units yet</h2><p>Add verified physical room units as hotel management approves them. Public categories remain available.</p></div> :
      <div className="inventory-table"><div className="inventory-head"><span>Room</span><span>Category</span><span>Rate</span><span>Media</span><span>Live status</span><span /></div>
      {visible.map(room => <div className="inventory-row" key={room._id}><span><strong>{room.unitCode}</strong><small>{room.floor || "Floor not set"}</small></span><span>{room.name}</span><span><strong>UGX {room.priceUGX.toLocaleString()}</strong><small>USD {room.priceUSD || 0}</small></span><span className="media-state">{room.media?.length ? <ImageIcon /> : <Box />}{room.media?.length || 0} assets{room.panorama?.url && <a href={room.panorama.url} target="_blank" rel="noreferrer"><ExternalLink /> Spatial</a>}</span><span><select className={`status ${room.status}`} value={room.status} onChange={event => changeStatus(room, event.target.value as Status)}>{statuses.map(status => <option key={status}>{status}</option>)}</select></span><span>{superadmin && <button className="delete-room" onClick={() => remove(room)} title="Remove room"><Trash2 /></button>}</span></div>)}</div>}
    {showCreate && <div className="room-form-backdrop"><form onSubmit={create} className="room-form"><button type="button" className="form-close" onClick={() => setShowCreate(false)}><X /></button><small>VERIFIED INVENTORY</small><h2>Add a physical room</h2><p>Use the hotel&apos;s real unit code. Category pricing is drawn from the approved public catalogue.</p><label>Category<select name="category" required>{categories.map(category => <option value={category[0]} key={category[0]}>{category[1]} · UGX {category[2].toLocaleString()}</option>)}</select></label><div><label>Room / unit code<input name="unitCode" placeholder="e.g. 204" required /></label><label>Floor or wing<input name="floor" placeholder="e.g. Second floor" /></label></div><label>Initial status<select name="status">{statuses.map(status => <option key={status}>{status}</option>)}</select></label><label>Cloudinary cover image URL<input name="mediaUrl" type="url" placeholder="https://res.cloudinary.com/..." /></label><div><label>Spatial asset type<select name="panoramaType"><option value="equirectangular">360 panorama</option><option value="matterport">Matterport tour</option><option value="model3d">3D model</option></select></label><label>Approved spatial URL<input name="panoramaUrl" type="url" placeholder="Optional verified asset URL" /></label></div><button className="save-room"><Save /> Save room unit</button></form></div>}
  </section>;
}
