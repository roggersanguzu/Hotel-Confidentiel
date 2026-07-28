import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession, createSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/models/User";

const profileSchema = z.object({ action: z.literal("profile"), name: z.string().trim().min(2).max(80), email: z.string().email(), phone: z.string().trim().max(24).optional() });
const passwordSchema = z.object({ action: z.literal("password"), currentPassword: z.string().min(8), newPassword: z.string().min(8).max(128).regex(/[A-Z]/).regex(/[a-z]/).regex(/[0-9]/) });
const schema = z.discriminatedUnion("action", [profileSchema, passwordSchema]);

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  await connectToDatabase();
  const user = await User.findById(session.id).select("name email phone role createdAt");
  return user ? NextResponse.json(user) : NextResponse.json({ error: "Account not found." }, { status: 404 });
}

export async function PUT(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  if (session.role === "superadmin") return NextResponse.json({ error: "Superadministrator identity changes require a secured administrative procedure." }, { status: 403 });
  try {
    const input = schema.parse(await request.json());
    await connectToDatabase();
    if (input.action === "profile") {
      const email = input.email.toLowerCase();
      if (await User.exists({ email, _id: { $ne: session.id } })) return NextResponse.json({ error: "That email is already registered." }, { status: 409 });
      const user = await User.findByIdAndUpdate(session.id, { name: input.name, email, phone: input.phone || undefined }, { new: true, runValidators: true });
      if (!user) return NextResponse.json({ error: "Account not found." }, { status: 404 });
      await createSession({ id: user.id, name: user.name, email: user.email, role: user.role });
      return NextResponse.json({ ok: true, name: user.name, email: user.email, phone: user.phone });
    }
    const user = await User.findById(session.id).select("+passwordHash");
    if (!user || !(await bcrypt.compare(input.currentPassword, user.passwordHash))) return NextResponse.json({ error: "Your current password is incorrect." }, { status: 400 });
    if (await bcrypt.compare(input.newPassword, user.passwordHash)) return NextResponse.json({ error: "Choose a password you have not already used here." }, { status: 400 });
    user.passwordHash = await bcrypt.hash(input.newPassword, 12);
    await user.save();
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Review the information and password requirements." }, { status: 400 });
    return NextResponse.json({ error: "The account could not be updated." }, { status: 500 });
  }
}
