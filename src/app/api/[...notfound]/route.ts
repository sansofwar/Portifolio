import { NextRequest, NextResponse } from "next/server";
import { API_ENDPOINTS } from "@/lib/portfolio-api-data";

function handleNotFound(request: NextRequest) {
  return NextResponse.json(
    {
      ok: false,
      status: 404,
      error: "ENDPOINT_NOT_FOUND",
      message: "Endpoint não encontrado.",
      requestedPath: request.nextUrl.pathname,
      method: request.method,
      availableEndpoints: API_ENDPOINTS,
    },
    {
      status: 404,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    }
  );
}

export const GET = handleNotFound;
export const POST = handleNotFound;
export const PUT = handleNotFound;
export const PATCH = handleNotFound;
export const DELETE = handleNotFound;