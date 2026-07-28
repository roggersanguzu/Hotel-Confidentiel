import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/models/User";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().email(),
  phone: z.string().trim().min(7).max(24).optional().or(z.literal("")),
  password: z.string().min(8).max(128).regex(/[A-Z]/, "Include an uppercase letter").regex(/[a-z]/, "Include a lowercase letter").regex(/[0-9]/, "Include a number"),
});

export async function POST(request: Request) {
  try {
    const input = schema.parse(await request.json());
    await connectToDatabase();
    const email = input.email.toLowerCase();
    if (await User.exists({ email })) return NextResponse.json({ error: "An account already exists for this email." }, { status: 409 });
    const user = await User.create({ name: input.name, email, phone: input.phone || undefined, passwordHash: await bcrypt.hash(input.password, 12), role: "guest", isActive: true });
    await createSession({ id: user.id, name: user.name, email: user.email, role: "guest" });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: error.issues[0]?.message || "Check your account details." }, { status: 400 });
    return NextResponse.json({ error: "Account creation is temporarily unavailable." }, { status: 500 });
  }
}
