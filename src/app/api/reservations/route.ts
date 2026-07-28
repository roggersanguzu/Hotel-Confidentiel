import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Reservation } from "@/models/Reservation";

const schema = z.object({ guestName: z.string().min(2), email: z.string().email(), roomSlug: z.string().min(2), checkIn: z.coerce.date(), checkOut: z.coerce.date(), guests: z.number().int().min(1).max(12) });

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  await connectToDatabase();
  const query = session.role === "guest" ? { guest: session.id } : {};
  return NextResponse.json(await Reservation.find(query).sort({ createdAt: -1 }).limit(100).lean());
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  try {
    const input = schema.parse(await request.json());
    if (input.checkOut <= input.checkIn) return NextResponse.json({ error: "Check-out must be after check-in." }, { status: 400 });
    await connectToDatabase();
    const reference = `HLC-${Date.now().toString(36).toUpperCase()}`;
    const reservation = await Reservation.create({ ...input, guest: session.id, reference });
    return NextResponse.json(reservation, { status: 201 });
  } catch {
    return NextResponse.json({ error: "The reservation details are incomplete." }, { status: 400 });
  }
}
