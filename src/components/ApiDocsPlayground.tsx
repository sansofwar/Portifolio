"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Play, Terminal } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import type { ApiEndpointDescriptor } from "@/lib/portfolio-api-data";

interface ApiDocsPlaygroundProps {
  endpoints: readonly ApiEndpointDescriptor[];
}

interface EndpointResult {
  status: number;
  statusText: string;
  ok: boolean;
  durationMs: number;
  body: string;
}

const SAMPLE_QUERY_BY_PATH: Record<string, string> = {
  "/api/health": "/api/health",
  "/api/profile": "/api/profile",
  "/api/projects": "/api/projects?category=gs-group",
};

export function ApiDocsPlayground({ endpoints }: ApiDocsPlaygroundProps) {
  const [results, setResults] = useState<Record<string, EndpointResult>>({});
  const [loadingPath, setLoadingPath] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [projectsQuery, setProjectsQuery] = useState("/api/projects");

  function buildCurl(endpoint: ApiEndpointDescriptor): string {
    const origin =
      typeof window !== "undefined" && window.location.origin
        ? window.location.origin
        : portfolioConfig.siteUrl;

    if (endpoint.method === "POST") {
      return `curl -s -X POST "${origin}${endpoint.path}" -H "Content-Type: application/json" -d '{"name":"Marina Costa","contact":"(84) 99999-0000","topic":"Projeto sob medida (GS Group)","message":"Quero conversar sobre um sistema web."}'`;
    }

    const targetPath = endpoint.path === "/api/projects" ? projectsQuery : endpoint.path;
    return `curl -s "${origin}${targetPath}"`;
  }

  async function copyText(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  }

  async function runGetEndpoint(endpoint: ApiEndpointDescriptor) {
    const targetPath = endpoint.path === "/api/projects" ? projectsQuery : endpoint.path;
    setLoadingPath(endpoint.path);
    const started = performance.now();

    try {
      const res = await fetch(targetPath, {
        headers: { Accept: "application/json" },
        cache: "no-store",
      });
      const durationMs = Math.max(1, Math.round(performance.now() - started));
      const raw = await res.text();
      let formatted = raw;
      try {
        formatted = JSON.stringify(JSON.parse(raw), null, 2);
      } catch {
        formatted = raw;
      }

      setResults((prev) => ({
        ...prev,
        [endpoint.path]: {
          status: res.status,
          statusText: res.statusText || (res.ok ? "OK" : "Error"),
          ok: res.ok,
          durationMs,
          body: formatted,
        },
      }));
    } catch {
      const durationMs = Math.max(1, Math.round(performance.now() - started));
      setResults((prev) => ({
        ...prev,
        [endpoint.path]: {
          status: 0,
          statusText: "NETWORK_ERROR",
          ok: false,
          durationMs,
          body: JSON.stringify(
            { ok: false, error: "NETWORK_ERROR", message: "Não foi possível consultar a rota agora." },
            null,
            2
          ),
        },
      }));
    } finally {
      setLoadingPath(null);
    }
  }

  return (
    <div className="space-y-5">
      {endpoints.map((endpoint) => {
        const isPost = endpoint.method === "POST";
        const isLoading = loadingPath === endpoint.path;
        const result = results[endpoint.path];
        const curl = buildCurl(endpoint);
        const curlKey = `curl-${endpoint.path}`;
        const jsonKey = `json-${endpoint.path}`;

        return (
          <article
            key={`${endpoint.method}-${endpoint.path}`}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 font-mono text-sm font-bold">
                  <span
                    className={`rounded px-2 py-0.5 text-xs ${
                      isPost
                        ? "bg-sky-500/15 text-sky-600 dark:text-sky-300"
                        : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    }`}
                  >
                    {endpoint.method}
                  </span>
                  <span className="text-[var(--text-primary)]">{endpoint.path}</span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {endpoint.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void copyText(curlKey, curl)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60"
                >
                  {copiedKey === curlKey ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span>curl copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar curl</span>
                    </>
                  )}
                </button>

                {isPost ? (
                  <Link
                    href="/#contato"
                    className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-4 font-mono text-xs font-semibold text-[var(--accent-primary-foreground)] transition-opacity hover:opacity-90"
                  >
                    <span>Testar no formulário</span>
                    <ArrowUpRight className="interactive-arrow h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => void runGetEndpoint(endpoint)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-4 font-mono text-xs font-semibold text-[var(--accent-primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isLoading ? "Consultando..." : "Executar rota"}</span>
                  </button>
                )}
              </div>
            </div>

            {endpoint.path === "/api/projects" && (
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3.5">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">Filtro rápido:</span>
                {[
                  { label: "Todos", value: "/api/projects" },
                  { label: "category=gs-group", value: SAMPLE_QUERY_BY_PATH["/api/projects"] },
                  { label: "category=pessoal", value: "/api/projects?category=pessoal" },
                  { label: "slug=casa-mare", value: "/api/projects?slug=casa-mare" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setProjectsQuery(opt.value)}
                    className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      projectsQuery === opt.value
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
                        : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {(endpoint.queryParams || endpoint.bodyFields) && (
              <div className="mt-4 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-3.5 sm:grid-cols-2">
                {endpoint.queryParams && (
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Query params opcionais
                    </p>
                    <ul className="mt-1.5 space-y-1 font-mono text-xs text-[var(--text-secondary)]">
                      {endpoint.queryParams.map((param) => (
                        <li key={param}>• {param}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {endpoint.bodyFields && (
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Campos do JSON (Body)
                    </p>
                    <ul className="mt-1.5 space-y-1 font-mono text-xs text-[var(--text-secondary)]">
                      {endpoint.bodyFields.map((field) => (
                        <li key={field}>• {field}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <div className="mt-4 flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-[11px] text-[var(--text-secondary)]">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
              <code className="truncate">{curl}</code>
            </div>

            {result && (
              <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border)] bg-[#0C0E14] text-slate-100">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        result.ok
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-amber-500/15 text-amber-300"
                      }`}
                    >
                      {result.status || "ERR"} {result.statusText}
                    </span>
                    <span className="text-[11px] text-slate-400 tabular-nums">
                      {result.durationMs} ms
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => void copyText(jsonKey, result.body)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200 hover:border-emerald-400/50"
                  >
                    {copiedKey === jsonKey ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                        <span>JSON copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copiar JSON</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="max-h-80 overflow-auto p-4 font-mono text-xs leading-relaxed text-emerald-200/95">
                  <code>{result.body}</code>
                </pre>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
