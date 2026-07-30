import { NextResponse } from "next/server";
import { clearSession } from "@/lib/auth";

export async function POST(request: Request) {
  await clearSession();
  // A POST logout must redirect with 303 so the destination is requested with
  // GET. A 307 preserves POST and can turn the homepage redirect into a 404.
  return NextResponse.redirect(new URL("/", request.url), { status: 303 });
}
