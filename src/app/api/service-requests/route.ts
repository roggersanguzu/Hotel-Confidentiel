import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { ServiceRequest } from "@/models/ServiceRequest";

const schema = z.object({ category: z.enum(["housekeeping", "maintenance", "concierge", "transport", "feedback", "other"]), title: z.string().min(3).max(100), description: z.string().max(1000).optional(), priority: z.enum(["low", "normal", "high", "urgent"]).default("normal") });

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  await connectToDatabase();
  return NextResponse.json(await ServiceRequest.find(session.role === "guest" ? { guest: session.id } : {}).sort({ createdAt: -1 }).limit(100).lean());
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  try {
    const input = schema.parse(await request.json());
    await connectToDatabase();
    return NextResponse.json(await ServiceRequest.create({ ...input, guest: session.id, reference: `SR-${Date.now().toString(36).toUpperCase()}` }), { status: 201 });
  } catch {
    return NextResponse.json({ error: "Please complete the service request." }, { status: 400 });
  }
}
