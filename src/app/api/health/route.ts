import { NextResponse } from "next/server";
import { API_ENDPOINTS, API_PROJECTS, API_SIGNATURE_HEADERS } from "@/lib/portfolio-api-data";

const PROCESS_STARTED_AT = Date.now();

export async function GET() {
  const startedAt = performance.now();
  const uptimeSeconds = Math.max(
    0,
    Math.floor((Date.now() - PROCESS_STARTED_AT) / 1000)
  );
  const timestamp = new Date().toISOString();
  const latencyMs = Number((performance.now() - startedAt).toFixed(2));

  return NextResponse.json(
    {
      ok: true,
      status: "operational",
      service: "portfolio-samuel-api",
      uptimeSeconds,
      latencyMs,
      timestamp,
      stats: {
        projectsCount: API_PROJECTS.length,
        endpointsCount: API_ENDPOINTS.length,
      },
      endpoints: API_ENDPOINTS,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "X-Response-Time": `${latencyMs}ms`,
        ...API_SIGNATURE_HEADERS,
      },
    }
  );
}