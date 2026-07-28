import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { EventBooking } from "@/models/EventBooking";

const requestSchema = z.object({
  contactName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().min(7).max(30),
  preferredContact: z.enum(["phone", "email", "whatsapp"]),
  eventType: z.enum(["conference", "wedding", "workshop", "exhibition", "private-dining", "other"]),
  eventDate: z.coerce.date().refine(date => date > new Date(), "Choose a future date."),
  attendees: z.coerce.number().int().min(1).max(5000),
  requirements: z.string().trim().min(10).max(3000),
});

export async function POST(request: Request) {
  try {
    const input = requestSchema.parse(await request.json());
    const session = await getSession();
    await connectToDatabase();
    const reference = `EVT-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
    const booking = await EventBooking.create({ ...input, reference, client: session?.role === "guest" ? session.id : undefined, status: "inquiry" });
    return NextResponse.json({ ok: true, reference: booking.reference }, { status: 201 });
  } catch (error) {
    const message = error instanceof z.ZodError ? error.issues[0]?.message : "Your request could not be submitted.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

const updateSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["inquiry", "proposal", "confirmed", "completed", "cancelled"]),
  adminNotes: z.string().trim().max(2000).optional(),
});

export async function PATCH(request: Request) {
  const session = await getSession();
  if (!session || session.role === "guest") return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  try {
    const { id, ...updates } = updateSchema.parse(await request.json());
    await connectToDatabase();
    const booking = await EventBooking.findByIdAndUpdate(id, { ...updates, respondedAt: new Date() }, { new: true, runValidators: true }).lean();
    return booking ? NextResponse.json(booking) : NextResponse.json({ error: "Request not found." }, { status: 404 });
  } catch {
    return NextResponse.json({ error: "The response could not be saved." }, { status: 400 });
  }
}
