import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Room } from "@/models/Room";

const categories = ["penthouse", "presidential-suite", "executive-suite", "double-deluxe", "deluxe-suite", "suite-room"] as const;
const statuses = ["available", "occupied", "cleaning", "maintenance", "out-of-service"] as const;
const mediaSchema = z.object({ url: z.string().url(), publicId: z.string().optional(), resourceType: z.enum(["image", "video", "raw"]).default("image") });
const panoramaSchema = z.object({ url: z.string().url(), publicId: z.string().optional(), type: z.enum(["equirectangular", "matterport", "model3d"]) }).optional().nullable();
const baseSchema = z.object({
  name: z.string().min(2).max(100),
  categorySlug: z.enum(categories),
  unitCode: z.string().min(1).max(24).transform(value => value.toUpperCase()),
  floor: z.string().max(30).optional(),
  description: z.string().max(1200).optional(),
  priceUGX: z.number().int().nonnegative(),
  priceUSD: z.number().nonnegative().optional(),
  maxGuests: z.number().int().min(1).max(20),
  amenities: z.array(z.string().min(1).max(80)).max(30).default([]),
  media: z.array(mediaSchema).max(30).default([]),
  panorama: panoramaSchema,
  status: z.enum(statuses).default("available"),
  published: z.boolean().default(true),
  active: z.boolean().default(true),
});

async function administrator() {
  const session = await getSession();
  return session && session.role !== "guest" ? session : null;
}

export async function GET() {
  if (!(await administrator())) return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  await connectToDatabase();
  const rooms = await Room.find().sort({ categorySlug: 1, unitCode: 1 }).lean();
  return NextResponse.json(rooms);
}

export async function POST(request: Request) {
  const session = await administrator();
  if (session?.role !== "superadmin") return NextResponse.json({ error: "Super administrator access required." }, { status: 403 });
  try {
    const input = baseSchema.parse(await request.json());
    await connectToDatabase();
    const slug = `${input.categorySlug}-${input.unitCode.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    const room = await Room.create({ ...input, slug });
    return NextResponse.json(room, { status: 201 });
  } catch (error) {
    const duplicate = error instanceof Error && error.message.includes("E11000");
    return NextResponse.json({ error: duplicate ? "That room code already exists." : "The room details could not be saved." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const session = await administrator();
  if (!session) return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  try {
    const payload = await request.json();
    const id = z.string().min(1).parse(payload.id);
    const allowed = session.role === "superadmin"
      ? baseSchema.partial().parse(payload)
      : z.object({ status: z.enum(statuses), active: z.boolean().optional() }).parse(payload);
    const { id: ignored, ...updates } = allowed as typeof allowed & { id?: string };
    void ignored;
    await connectToDatabase();
    const room = await Room.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    return room ? NextResponse.json(room) : NextResponse.json({ error: "Room not found." }, { status: 404 });
  } catch {
    return NextResponse.json({ error: "The room update could not be applied." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const session = await administrator();
  if (session?.role !== "superadmin") return NextResponse.json({ error: "Super administrator access required." }, { status: 403 });
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Room id is required." }, { status: 400 });
  await connectToDatabase();
  const room = await Room.findByIdAndDelete(id);
  return room ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Room not found." }, { status: 404 });
}
