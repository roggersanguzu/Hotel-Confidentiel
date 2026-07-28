import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Order } from "@/models/Order";

const schema = z.object({
  reservationId: z.string().optional(),
  servicePoint: z.enum(["room", "restaurant", "pool"]),
  roomOrTable: z.string().max(30).optional(),
  items: z.array(z.object({ name: z.string().min(1), quantity: z.number().int().min(1).max(20), unitPriceUGX: z.number().nonnegative(), notes: z.string().max(300).optional() })).min(1),
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  await connectToDatabase();
  return NextResponse.json(await Order.find(session.role === "guest" ? { guest: session.id } : {}).sort({ createdAt: -1 }).limit(100).lean());
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  try {
    const input = schema.parse(await request.json());
    const totalUGX = input.items.reduce((total, item) => total + item.quantity * item.unitPriceUGX, 0);
    await connectToDatabase();
    const order = await Order.create({ ...input, reservation: input.reservationId, guest: session.id, totalUGX });
    return NextResponse.json(order, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Order details are incomplete." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const session = await getSession();
  if (!session || session.role === "guest") return NextResponse.json({ error: "Hotel team access required." }, { status: 403 });
  const input = z.object({ id: z.string(), status: z.enum(["received", "preparing", "ready", "delivered", "cancelled"]) }).safeParse(await request.json());
  if (!input.success) return NextResponse.json({ error: "Invalid order update." }, { status: 400 });
  await connectToDatabase();
  const order = await Order.findByIdAndUpdate(input.data.id, { status: input.data.status }, { new: true });
  return order ? NextResponse.json(order) : NextResponse.json({ error: "Order not found." }, { status: 404 });
}
