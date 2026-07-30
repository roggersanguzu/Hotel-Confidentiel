"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, Box, Check, ChevronLeft, ChevronRight, Maximize2, ScanLine, Users, X } from "lucide-react";
import { useRef, useState } from "react";
import { publishedRooms } from "@/lib/hotel-data";
import { BackLink } from "@/components/BackLink";

const details: Record<string, { label: string; description: string; amenities: string[] }> = {
  penthouse: { label: "The signature residence", description: "An expansive skyline retreat with panoramic views, generous living areas and refined contemporary finishes.", amenities: ["Continental breakfast", "High-speed Wi-Fi", "Air conditioning", "Private living spaces"] },
  "presidential-suite": { label: "Grand and exclusive", description: "A sanctuary of grandeur with a private foyer, lavish living room and carefully selected furnishings.", amenities: ["Continental breakfast", "High-speed Wi-Fi", "Air conditioning", "Jacuzzi"] },
  "executive-suite": { label: "Refined business comfort", description: "Designed for focus and rest with a plush king bed, practical workspace and fast connectivity.", amenities: ["Continental breakfast", "High-speed Wi-Fi", "Air conditioning", "Workspace"] },
  "double-deluxe": { label: "More room to unwind", description: "A comfortable, stylish room with two generous beds, ideal for colleagues, friends or family.", amenities: ["Continental breakfast", "High-speed Wi-Fi", "Air conditioning", "Two beds"] },
  "deluxe-suite": { label: "Easy, elegant living", description: "A calm, modern suite shaped around natural light, comfort and the essentials of an effortless stay.", amenities: ["Continental breakfast", "High-speed Wi-Fi", "Air conditioning", "Self-contained bathroom"] },
  "suite-room": { label: "A restful essential", description: "A welcoming self-contained room offering excellent value, privacy and all the modern essentials.", amenities: ["Continental breakfast", "High-speed Wi-Fi", "Air conditioning", "Self-contained bathroom"] },
};

const roomGalleries: Record<string, string[]> = {
  penthouse: Array.from({ length: 9 }, (_, index) => `/images/room-gallery/${String(index + 1).padStart(2, "0")}-penthouse.${index > 4 ? "jpeg" : "jpg"}`),
  "presidential-suite": [
    ...Array.from({ length: 7 }, (_, index) => `/images/room-gallery/${String(index + 10).padStart(2, "0")}-presidential-suite-room.${[4, 5].includes(index) ? "jpeg" : "jpg"}`),
    "/images/room-gallery/06-penthouse.jpeg", "/images/room-gallery/09-penthouse.jpeg",
  ],
  "executive-suite": [
    "/images/room-gallery/17-executive-suite-room.jpeg", "/images/room-gallery/18-executive-suite-room.jpeg", "/images/room-gallery/19-executive-suite-room.jpeg",
    "/images/room-gallery/06-penthouse.jpeg", "/images/room-gallery/09-penthouse.jpeg", "/images/room-gallery/16-presidential-suite-room.jpg",
  ],
  "double-deluxe": [
    "/images/room-gallery/20-double-deluxe-suite-room.jpeg", "/images/room-gallery/21-double-deluxe-suite-room.jpg", "/images/room-gallery/22-double-deluxe-suite-room.jpg",
    "/images/room-gallery/23-double-deluxe-suite-room.jpg", "/images/room-gallery/24-double-deluxe-suite-room.jpeg", "/images/room-gallery/16-presidential-suite-room.jpg",
  ],
  "deluxe-suite": Array.from({ length: 5 }, (_, index) => `/images/room-gallery/${index + 25}-deluxe-suite-room.jpg`),
  "suite-room": Array.from({ length: 4 }, (_, index) => `/images/room-gallery/${index + 30}-suite-room.jpg`),
};

type InventorySummary = { categorySlug: string; available: number; total: number; panorama?: { url: string; type: string } };

export function RoomExplorer({ inventory = [] }: { inventory?: InventorySummary[] }) {
  const [selected, setSelected] = useState<(typeof publishedRooms)[number] | null>(null);
  const [rotation, setRotation] = useState(0);
  const [viewIndex, setViewIndex] = useState(0);
  const dragStart = useRef<number | null>(null);
  function openRoom(room: (typeof publishedRooms)[number]) { setSelected(room); setRotation(0); setViewIndex(0); }
  function moveView(direction: number) {
    if (!selected) return;
    const images = roomGalleries[selected.slug];
    setViewIndex((viewIndex + direction + images.length) % images.length);
    setRotation(rotation + direction * 14);
  }
  return <main className="rooms-page">
    <header><BackLink fallback="/">Hotel home</BackLink><div><small>SIX DISTINCTIVE WAYS TO STAY</small><h1>Rooms with a<br /><em>sense of place.</em></h1><p>Explore every accommodation category currently published by Hotel Le&apos; Confidentiel. Rates are indicative and confirmed for your selected dates.</p><Link className="official-tour-link" href="/virtual-tour"><ScanLine /> Enter the official 360° hotel tour <ArrowRight /></Link></div><div className="room-header-stat"><strong>84+</strong><span>rooms and a<br />signature penthouse</span></div></header>
    <section className="catalogue-grid">{publishedRooms.map((room, index) => { const live = inventory.find(item => item.categorySlug === room.slug); return <article id={room.slug} key={room.slug}>
      <div className="catalogue-image"><Image src={room.mediaUrl} alt={room.name} fill sizes="(max-width:700px) 100vw, 33vw" /><span>0{index + 1}</span><i>{roomGalleries[room.slug].length} verified views</i><button onClick={() => openRoom(room)}><Box /> {live?.panorama ? "Spatial tour available" : "All-angle preview"}</button></div>
      <div className="catalogue-copy"><small>{details[room.slug].label}</small><h2>{room.name}</h2><p>{details[room.slug].description}</p><div className="amenity-line"><span><Users /> Up to {room.maxGuests} guests</span><span><BedDouble /> Breakfast included</span></div><div className="room-price"><span>From</span><strong>UGX {room.ugx.toLocaleString()}</strong><small>or USD {room.usd} per night</small></div><div className="catalogue-actions"><button onClick={() => openRoom(room)}>Explore room <Maximize2 /></button><Link href={`/book?room=${room.slug}`}>Book this room <ArrowRight /></Link><Link className="tour-action" href="/virtual-tour">Official 360° <ScanLine /></Link></div></div>
      {live && <div className="live-availability"><i className={live.available ? "ready" : ""} />{live.available ? `${live.available} managed unit${live.available === 1 ? "" : "s"} ready` : "Request availability"}</div>}
    </article>})}</section>
    {selected && <div className="spatial-backdrop"><section className="spatial-modal"><button className="spatial-close" onClick={() => setSelected(null)}><X /></button>{inventory.find(item => item.categorySlug === selected.slug)?.panorama?.type === "matterport" ? <div className="spatial-stage"><iframe title={`${selected.name} spatial tour`} src={inventory.find(item => item.categorySlug === selected.slug)!.panorama!.url} allowFullScreen /></div> : <div className="spatial-stage" onPointerDown={event => { dragStart.current = event.clientX; }} onPointerUp={event => { if (dragStart.current !== null && Math.abs(event.clientX - dragStart.current) > 30) moveView(event.clientX < dragStart.current ? 1 : -1); dragStart.current = null; }}><Image src={roomGalleries[selected.slug][viewIndex]} alt={`View ${viewIndex + 1} of ${selected.name}`} fill sizes="70vw" style={{ transform: `perspective(1100px) rotateY(${Math.max(-3, Math.min(3, rotation % 7))}deg) scale(1.04)` }} /><div className="spatial-grid" /><span><Box /> Drag or use arrows to explore every verified angle</span><button className="rotate-left" onClick={() => moveView(-1)}><ChevronLeft /></button><button className="rotate-right" onClick={() => moveView(1)}><ChevronRight /></button><div className="view-counter">{viewIndex + 1} / {roomGalleries[selected.slug].length}</div></div>}<div className="spatial-info"><small>ALL-ANGLE ROOM EXPLORER</small><h2>{selected.name}</h2><p>{details[selected.slug].description}</p><div className="spatial-thumbs">{roomGalleries[selected.slug].map((image, index) => <button className={index === viewIndex ? "active" : ""} key={image} onClick={() => { setViewIndex(index); setRotation(index * 12); }}><Image src={image} alt={`Choose view ${index + 1}`} fill sizes="80px" /></button>)}</div><div>{details[selected.slug].amenities.map(item => <span key={item}><Check /> {item}</span>)}</div><strong>UGX {selected.ugx.toLocaleString()} <small>per night</small></strong><Link href={`/book?room=${selected.slug}`}>Continue to booking <ArrowRight /></Link><p className="spatial-disclaimer">{inventory.find(item => item.categorySlug === selected.slug)?.panorama ? "This category includes an approved hotel-provided spatial asset." : "These are multiple verified viewpoints, not a synthetic 3D reconstruction. True free-camera 3D requires panoramic scans, LiDAR or photogrammetry captured inside the room."}</p></div></section></div>}
  </main>;
}
