import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/models/User";

async function superadmin() {
  const session = await getSession();
  return session?.role === "superadmin" ? session : null;
}

export async function GET() {
  if (!(await superadmin())) return NextResponse.json({ error: "Super administrator access required." }, { status: 403 });
  await connectToDatabase();
  return NextResponse.json(await User.find().select("-passwordHash").sort({ createdAt: -1 }).lean());
}

const createSchema = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(10), role: z.enum(["admin", "superadmin"]) });
export async function POST(request: Request) {
  if (!(await superadmin())) return NextResponse.json({ error: "Super administrator access required." }, { status: 403 });
  try {
    const input = createSchema.parse(await request.json());
    await connectToDatabase();
    const user = await User.create({ name: input.name, email: input.email.toLowerCase(), passwordHash: await bcrypt.hash(input.password, 12), role: input.role, isActive: true });
    return NextResponse.json({ id: user.id, name: user.name, email: user.email, role: user.role, isActive: user.isActive }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create the internal account." }, { status: 400 });
  }
}

const updateSchema = z.object({ id: z.string(), isActive: z.boolean().optional(), name: z.string().min(2).optional(), role: z.enum(["admin", "guest"]).optional() });
export async function PATCH(request: Request) {
  const session = await superadmin();
  if (!session) return NextResponse.json({ error: "Super administrator access required." }, { status: 403 });
  try {
    const input = updateSchema.parse(await request.json());
    if (input.id === session.id && input.isActive === false) return NextResponse.json({ error: "You cannot suspend your own account." }, { status: 400 });
    const { id, ...updates } = input;
    await connectToDatabase();
    const user = await User.findByIdAndUpdate(id, updates, { new: true }).select("-passwordHash");
    return user ? NextResponse.json(user) : NextResponse.json({ error: "Account not found." }, { status: 404 });
  } catch {
    return NextResponse.json({ error: "Unable to update the account." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const session = await superadmin();
  if (!session) return NextResponse.json({ error: "Super administrator access required." }, { status: 403 });
  const id = new URL(request.url).searchParams.get("id");
  if (!id || id === session.id) return NextResponse.json({ error: "This account cannot be deleted." }, { status: 400 });
  await connectToDatabase();
  const target = await User.findById(id);
  if (!target || target.role === "superadmin") return NextResponse.json({ error: "A superadministrator account cannot be deleted here." }, { status: 400 });
  await target.deleteOne();
  return NextResponse.json({ ok: true });
}
