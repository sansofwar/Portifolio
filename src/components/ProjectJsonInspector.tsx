"use client";

import { useState } from "react";
import { Check, Copy, Play, Terminal } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

interface ProjectJsonInspectorProps {
  slug: string;
}

interface InspectState {
  status: number;
  statusText: string;
  ok: boolean;
  durationMs: number;
  body: string;
}

export function ProjectJsonInspector({ slug }: ProjectJsonInspectorProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<InspectState | null>(null);
  const [copiedCurl, setCopiedCurl] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  const endpointPath = `/api/projects?slug=${encodeURIComponent(slug)}`;

  function getCurlCommand(): string {
    const origin =
      typeof window !== "undefined" && window.location.origin
        ? window.location.origin
        : portfolioConfig.siteUrl;
    return `curl -s "${origin}${endpointPath}"`;
  }

  async function handleFetch() {
    setLoading(true);
    setCopiedJson(false);
    const started = performance.now();

    try {
      const res = await fetch(endpointPath, {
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
      setResult({
        status: res.status,
        statusText: res.statusText || (res.ok ? "OK" : "Error"),
        ok: res.ok,
        durationMs,
        body: formatted,
      });
    } catch {
      const durationMs = Math.max(1, Math.round(performance.now() - started));
      setResult({
        status: 0,
        statusText: "NETWORK_ERROR",
        ok: false,
        durationMs,
        body: JSON.stringify(
          { ok: false, error: "NETWORK_ERROR", message: "Não foi possível consultar a rota agora." },
          null,
          2
        ),
      });
    } finally {
      setLoading(false);
    }
  }

  async function copyToClipboard(text: string, setFlag: (value: boolean) => void) {
    try {
      await navigator.clipboard.writeText(text);
      setFlag(true);
      window.setTimeout(() => setFlag(false), 2000);
    } catch {
      setFlag(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inspecionar via API</span>
          </p>
          <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              GET
            </span>{" "}
            {endpointPath}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void copyToClipboard(getCurlCommand(), setCopiedCurl)}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60"
          >
            {copiedCurl ? (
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

          <button
            type="button"
            disabled={loading}
            onClick={() => void handleFetch()}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-4 font-mono text-xs font-semibold text-[var(--accent-primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{loading ? "Consultando..." : "Ver JSON real"}</span>
          </button>
        </div>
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
              <span className="text-[11px] text-slate-400 tabular-nums">{result.durationMs} ms</span>
            </div>

            <button
              type="button"
              onClick={() => void copyToClipboard(result.body, setCopiedJson)}
              className="inline-flex cursor-pointer items-center gap-1 rounded border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200 hover:border-emerald-400/50"
            >
              {copiedJson ? (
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
    </div>
  );
}
