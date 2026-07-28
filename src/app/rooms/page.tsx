import type { Metadata } from "next";
import { connectToDatabase } from "@/lib/mongodb";
import { Room } from "@/models/Room";
import { RoomExplorer } from "./room-explorer";
import "./rooms.css";

export const metadata: Metadata = {
  title: "Rooms & Suites", description: "Explore six published room and suite categories at Hotel Le' Confidentiel in Arua.",
  alternates: { canonical: "/rooms" },
  openGraph: { title: "Rooms & Suites at Hotel Le' Confidentiel", description: "Explore verified accommodation categories, room views and indicative rates in Arua.", url: "/rooms", images: ["/images/rooms/penthouse.jpg"] },
};
export const dynamic = "force-dynamic";

export default async function RoomsPage() {
  let inventory: { categorySlug: string; available: number; total: number; panorama?: { url: string; type: string } }[] = [];
  try {
    await connectToDatabase();
    const units = await Room.find({ active: true, published: true }).select("categorySlug status panorama").lean();
    const groups = new Map<string, { categorySlug: string; available: number; total: number; panorama?: { url: string; type: string } }>();
    for (const unit of units) {
      const current: { categorySlug: string; available: number; total: number; panorama?: { url: string; type: string } } =
        groups.get(unit.categorySlug) || { categorySlug: String(unit.categorySlug), available: 0, total: 0 };
      current.total += 1;
      if (unit.status === "available") current.available += 1;
      if (!current.panorama && unit.panorama?.url) current.panorama = { url: unit.panorama.url, type: unit.panorama.type };
      groups.set(unit.categorySlug, current);
    }
    inventory = [...groups.values()];
  } catch {
    // The verified category catalogue remains available if live inventory is offline.
  }
  return <RoomExplorer inventory={inventory} />;
}
