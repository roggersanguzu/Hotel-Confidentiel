import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";

export async function GET() {
  let database = "unavailable";
  try {
    const connection = await connectToDatabase();
    database = connection.connection.readyState === 1 ? "connected" : "connecting";
  } catch {}
  return NextResponse.json({
    status: database === "connected" ? "healthy" : "degraded",
    database,
    concierge: process.env.APP_ROUTER_API_KEY && process.env.APP_ROUTER_API_URL ? "configured" : "unconfigured",
    timestamp: new Date().toISOString(),
  }, { status: database === "connected" ? 200 : 503 });
}
