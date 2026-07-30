import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { GuestPreference } from "@/models/GuestPreference";

const schema = z.object({
  bedArrangement: z.string().max(80).optional(), roomTemperature: z.number().min(16).max(30).optional(),
  pillowPreference: z.string().max(80).optional(), dietaryRequirements: z.array(z.string()).max(20).default([]),
  allergies: z.array(z.string()).max(20).default([]), accessibilityRequirements: z.array(z.string()).max(20).default([]),
  housekeepingSchedule: z.string().max(80).optional(), minibarPreferences: z.array(z.string()).max(20).default([]),
  airportPickup: z.boolean().default(false), communicationChannel: z.enum(["email", "whatsapp", "sms"]).default("email"),
  stayIntent: z.enum(["restore", "focus", "celebrate", "explore"]).optional(),
  privacyLevel: z.enum(["private", "balanced", "social"]).optional(), expectedArrival: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  sensoryPreferences: z.array(z.string()).max(20).optional(),
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  await connectToDatabase();
  return NextResponse.json(await GuestPreference.findOne({ guest: session.id }).lean() || {});
}

export async function PUT(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "guest") return NextResponse.json({ error: "Guest access required." }, { status: 403 });
  try {
    const input = schema.parse(await request.json());
    await connectToDatabase();
    return NextResponse.json(await GuestPreference.findOneAndUpdate({ guest: session.id }, { ...input, guest: session.id }, { upsert: true, new: true }));
  } catch {
    return NextResponse.json({ error: "Please review your preference details." }, { status: 400 });
  }
}
