import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { CheckIn } from "@/models/CheckIn";
import { Reservation } from "@/models/Reservation";

const schema = z.object({
  reservationId: z.string(),
  arrivalTime: z.coerce.date().optional(),
  airportPickup: z.boolean().default(false),
  emergencyContact: z.string().max(120).optional(),
  acceptedPolicies: z.literal(true),
  identityDocument: z.object({ url: z.string().url(), publicId: z.string() }).optional(),
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  await connectToDatabase();
  return NextResponse.json(await CheckIn.find(session.role === "guest" ? { guest: session.id } : {}).populate("reservation").sort({ createdAt: -1 }).lean());
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  try {
    const input = schema.parse(await request.json());
    await connectToDatabase();
    const reservation = await Reservation.findOne({ _id: input.reservationId, ...(session.role === "guest" ? { guest: session.id } : {}) });
    if (!reservation) return NextResponse.json({ error: "Reservation not found." }, { status: 404 });
    const checkIn = await CheckIn.findOneAndUpdate({ reservation: reservation._id }, { guest: session.id, ...input, reservation: reservation._id, acceptedPoliciesAt: new Date(), status: "submitted" }, { upsert: true, new: true });
    return NextResponse.json(checkIn, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Check-in details are incomplete." }, { status: 400 });
  }
}
