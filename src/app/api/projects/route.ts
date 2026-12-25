import { NextRequest, NextResponse } from "next/server";
import {
  API_AVAILABLE_SLUGS,
  API_PROJECT_CATEGORIES,
  API_PROJECTS,
  API_PROJECTS_BY_CATEGORY,
  API_PROJECTS_BY_SLUG,
  API_SIGNATURE_HEADERS,
  isApiProjectCategory,
} from "@/lib/portfolio-api-data";

const CACHE_HEADER = "public, s-maxage=60, stale-while-revalidate=300";

export async function GET(request: NextRequest) {
  const startedAt = performance.now();
  const { searchParams } = request.nextUrl;
  const rawCategory = searchParams.get("category")?.trim().toLowerCase() ?? "";
  const rawSlug = searchParams.get("slug")?.trim().toLowerCase() ?? "";
  const timestamp = new Date().toISOString();

  if (rawSlug) {
    const project = API_PROJECTS_BY_SLUG.get(rawSlug);
    const latencyMs = Number((performance.now() - startedAt).toFixed(2));

    if (!project) {
      return NextResponse.json(
        {
          ok: false,
          endpoint: "/api/projects",
          timestamp,
          latencyMs,
          error: "PROJECT_NOT_FOUND",
          message: `Projeto '${rawSlug}' não encontrado.`,
          availableSlugs: API_AVAILABLE_SLUGS,
        },
        {
          status: 404,
          headers: {
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
            "X-Response-Time": `${latencyMs}ms`,
          },
        }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        endpoint: "/api/projects",
        timestamp,
        latencyMs,
        filter: { slug: rawSlug },
        data: project,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": CACHE_HEADER,
          "X-Content-Type-Options": "nosniff",
          "X-Response-Time": `${latencyMs}ms`,
          ...API_SIGNATURE_HEADERS,
        },
      }
    );
  }

  if (rawCategory && rawCategory !== "all") {
    if (!isApiProjectCategory(rawCategory)) {
      const latencyMs = Number((performance.now() - startedAt).toFixed(2));
      return NextResponse.json(
        {
          ok: false,
          endpoint: "/api/projects",
          timestamp,
          latencyMs,
          error: "INVALID_CATEGORY",
          message: `Categoria '${rawCategory}' inválida.`,
          availableCategories: API_PROJECT_CATEGORIES,
        },
        {
          status: 400,
          headers: {
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
            "X-Response-Time": `${latencyMs}ms`,
          },
        }
      );
    }

    const filtered = API_PROJECTS_BY_CATEGORY.get(rawCategory) ?? [];
    const latencyMs = Number((performance.now() - startedAt).toFixed(2));

    return NextResponse.json(
      {
        ok: true,
        endpoint: "/api/projects",
        timestamp,
        latencyMs,
        total: filtered.length,
        categories: API_PROJECT_CATEGORIES,
        filter: { category: rawCategory },
        data: filtered,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": CACHE_HEADER,
          "X-Content-Type-Options": "nosniff",
          "X-Response-Time": `${latencyMs}ms`,
          ...API_SIGNATURE_HEADERS,
        },
      }
    );
  }

  const latencyMs = Number((performance.now() - startedAt).toFixed(2));
  return NextResponse.json(
    {
      ok: true,
      endpoint: "/api/projects",
      timestamp,
      latencyMs,
      total: API_PROJECTS.length,
      categories: API_PROJECT_CATEGORIES,
      data: API_PROJECTS,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": CACHE_HEADER,
        "X-Content-Type-Options": "nosniff",
        "X-Response-Time": `${latencyMs}ms`,
      },
    }
  );
}