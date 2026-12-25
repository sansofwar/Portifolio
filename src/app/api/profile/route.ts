import { NextResponse } from "next/server";
import { API_PROFILE, API_SIGNATURE_HEADERS } from "@/lib/portfolio-api-data";

export async function GET() {
  const startedAt = performance.now();
  const timestamp = new Date().toISOString();
  const latencyMs = Number((performance.now() - startedAt).toFixed(2));

  return NextResponse.json(
    {
      ok: true,
      endpoint: "/api/profile",
      timestamp,
      latencyMs,
      data: API_PROFILE,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        "X-Content-Type-Options": "nosniff",
        "X-Response-Time": `${latencyMs}ms`,
        ...API_SIGNATURE_HEADERS,
      },
    }
  );
}