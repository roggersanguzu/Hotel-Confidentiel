import { NextResponse } from "next/server";
import { z } from "zod";
import { hotelProfile, publishedRooms } from "@/lib/hotel-data";

const schema = z.object({ messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(3000) })).min(1).max(20) });

export async function POST(request: Request) {
  const apiKey = process.env.APP_ROUTER_API_KEY;
  const apiUrl = process.env.APP_ROUTER_API_URL;
  if (!apiKey || !apiUrl) return NextResponse.json({ error: "The AI concierge is awaiting AppRouter configuration." }, { status: 503 });
  try {
    const { messages } = schema.parse(await request.json());
    const base = apiUrl.replace(/\/+$/, "");
    const endpoint = base.endsWith("/chat/completions") ? base : base === "https://openrouter.ai" ? `${base}/api/v1/chat/completions` : `${base}/chat/completions`;
    const payload = {
      model: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
      messages: [
        { role: "system", content: `You are Amara, the warm, concise digital host for ${hotelProfile.name}. Hotel-owned facts below are authoritative and always take priority over web results. Never invent this hotel's availability, facilities, room categories or prices. When a question is outside these facts or needs current world knowledge, use web search and cite useful sources. You may draw on established global luxury-hospitality knowledge to make thoughtful recommendations, but clearly distinguish general guidance from this hotel's confirmed services. Hotel facts: ${JSON.stringify(hotelProfile)}. Published indicative rooms: ${JSON.stringify(publishedRooms)}. Escalate availability, booking confirmation and uncertain hotel-specific claims to reservations@hotelleconfidentiel.com.` },
        ...messages,
      ],
      tools: [{
        type: "openrouter:web_search",
        parameters: {
          engine: "auto",
          max_results: 3,
          max_total_results: 5,
          user_location: { type: "approximate", city: "Arua", country: "UG", timezone: "Africa/Kampala" },
        },
      }],
    };
    let response: Response | undefined;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}`, "HTTP-Referer": "https://hotelleconfidentiel.com", "X-Title": "Hotel Le' Confidentiel Concierge" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(25000),
      });
      if (response.ok || ![408, 429, 500, 502, 503, 504].includes(response.status)) break;
    }
    if (!response) throw new Error("Provider did not respond");
    if (!response.ok) {
      console.error("Concierge provider failure:", response.status);
      throw new Error("Provider request failed");
    }
    return NextResponse.json(await response.json());
  } catch {
    return NextResponse.json({ error: "The concierge could not respond. Please try again." }, { status: 502 });
  }
}
