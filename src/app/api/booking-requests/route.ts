import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/lib/mongodb";
import { publishedRooms } from "@/lib/hotel-data";
import { Reservation } from "@/models/Reservation";

const schema = z.object({ guestName: z.string().trim().min(2).max(100), email: z.string().email(), phone: z.string().trim().min(7).max(30), roomSlug: z.string(), checkIn: z.coerce.date(), checkOut: z.coerce.date(), guests: z.number().int().min(1).max(6) });
export async function POST(request: Request) {
  try {
    const input = schema.parse(await request.json());
    const room = publishedRooms.find(item => item.slug === input.roomSlug);
    if (!room) return NextResponse.json({ error: "Select a valid room category." }, { status: 400 });
    const nights = Math.ceil((input.checkOut.getTime() - input.checkIn.getTime()) / 86400000);
    if (nights < 1 || nights > 60) return NextResponse.json({ error: "Choose a stay between 1 and 60 nights." }, { status: 400 });
    if (input.guests > room.maxGuests) return NextResponse.json({ error: `This category accommodates up to ${room.maxGuests} guests.` }, { status: 400 });
    await connectToDatabase();
    const reference = `HLC-${Date.now().toString(36).toUpperCase()}`;
    const reservation = await Reservation.create({ ...input, reference, totalUGX: room.ugx * nights, status: "pending" });
    return NextResponse.json({ reference: reservation.reference, totalUGX: reservation.totalUGX, message: "Your request is awaiting hotel confirmation." }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Review your booking details and try again." }, { status: 400 });
  }
}
