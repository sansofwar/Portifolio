"use client";

import { useState } from "react";
import { Check, Copy, Play, Terminal } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

interface EndpointOption {
  id: string;
  method: "GET";
  path: string;
  label: string;
  description: string;
}

const ENDPOINTS: readonly EndpointOption[] = [
  {
    id: "profile",
    method: "GET",
    path: "/api/profile",
    label: "Perfil e stack",
    description: "Bio, atuação na GS Group, stack técnica e canais diretos.",
  },
  {
    id: "projects",
    method: "GET",
    path: "/api/projects",
    label: "Catálogo de projetos",
    description: "Lista completa de sistemas, apps e projetos autorais.",
  },
  {
    id: "projects-gs",
    method: "GET",
    path: "/api/projects?category=gs-group",
    label: "Projetos GS Group",
    description: "Filtra somente os sistemas e demos comerciais da GS Group.",
  },
  {
    id: "health",
    method: "GET",
    path: "/api/health",
    label: "Status da API",
    description: "Verificação de saúde, rotas disponíveis e horário do servidor.",
  },
];

interface ApiResponseState {
  path: string;
  status: number;
  statusText: string;
  ok: boolean;
  durationMs: number;
  body: string;
}

export function RestApiExplorer() {
  const [selectedId, setSelectedId] = useState<string>(ENDPOINTS[0].id);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<ApiResponseState | null>(null);
  const [copiedCurl, setCopiedCurl] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  const selected = ENDPOINTS.find((item) => item.id === selectedId) ?? ENDPOINTS[0];

  function buildCurlCommand(path: string): string {
    const origin =
      typeof window !== "undefined" && window.location.origin
        ? window.location.origin
        : portfolioConfig.siteUrl;
    return `curl -s "${origin}${path}"`;
  }

  async function executeRequest(endpoint: EndpointOption) {
    setLoading(true);
    setCopiedJson(false);
    const start = performance.now();

    try {
      const res = await fetch(endpoint.path, {
        method: endpoint.method,
        headers: { Accept: "application/json" },
        cache: "no-store",
      });
      const elapsed = Math.max(1, Math.round(performance.now() - start));
      const rawText = await res.text();

      let formatted = rawText;
      try {
        const parsed = JSON.parse(rawText);
        formatted = JSON.stringify(parsed, null, 2);
      } catch {
        formatted = rawText || JSON.stringify({ status: res.status, message: "Sem corpo JSON." }, null, 2);
      }

      setResponse({
        path: endpoint.path,
        status: res.status,
        statusText: res.statusText || (res.ok ? "OK" : "Error"),
        ok: res.ok,
        durationMs: elapsed,
        body: formatted,
      });
    } catch {
      const elapsed = Math.max(1, Math.round(performance.now() - start));
      setResponse({
        path: endpoint.path,
        status: 0,
        statusText: "NETWORK_ERROR",
        ok: false,
        durationMs: elapsed,
        body: JSON.stringify(
          {
            ok: false,
            error: "NETWORK_ERROR",
            message: "Não foi possível alcançar o endpoint agora. Tente novamente em instantes.",
          },
          null,
          2
        ),
      });
    } finally {
      setLoading(false);
    }
  }

  async function copyText(text: string, onDone: (v: boolean) => void) {
    try {
      await navigator.clipboard.writeText(text);
      onDone(true);
      window.setTimeout(() => onDone(false), 2000);
    } catch {
      onDone(false);
    }
  }

  const curlCommand = buildCurlCommand(selected.path);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5 lg:col-span-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              Endpoints REST reais
            </span>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              Sob demanda
            </span>
          </div>

          <div className="space-y-2">
            {ENDPOINTS.map((endpoint) => {
              const active = endpoint.id === selected.id;
              return (
                <button
                  key={endpoint.id}
                  type="button"
                  onClick={() => setSelectedId(endpoint.id)}
                  className={`flex w-full cursor-pointer flex-col items-start rounded-lg border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                    active
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent-primary)]/40"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-primary)]">
                      <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        {endpoint.method}
                      </span>
                      <span className="truncate">{endpoint.path}</span>
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {endpoint.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5 border-t border-[var(--border)] pt-3.5">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
            <code className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
              {curlCommand}
            </code>
            <button
              type="button"
              onClick={() => void copyText(curlCommand, setCopiedCurl)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60"
            >
              {copiedCurl ? (
                <>
                  <Check className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Copiar curl</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => void executeRequest(selected)}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 text-xs font-semibold text-[var(--accent-primary-foreground)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{loading ? "Consultando endpoint..." : `Executar ${selected.method} ${selected.path}`}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col rounded-xl border border-[var(--border)] bg-[#0C0E14] text-slate-100 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-slate-400">Resposta</span>
            {response ? (
              <>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    response.ok
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-amber-500/15 text-amber-300"
                  }`}
                >
                  {response.status || "ERR"} {response.statusText}
                </span>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {response.durationMs} ms
                </span>
              </>
            ) : (
              <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-slate-400">
                Aguardando clique
              </span>
            )}
          </div>

          {response && (
            <button
              type="button"
              onClick={() => void copyText(response.body, setCopiedJson)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-white"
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
          )}
        </div>

        <div className="flex-1 overflow-auto p-4" aria-live="polite">
          {response ? (
            <pre className="max-h-[340px] overflow-auto font-mono text-xs leading-relaxed text-emerald-200/95">
              <code>{response.body}</code>
            </pre>
          ) : (
            <div className="flex min-h-[260px] flex-col items-center justify-center gap-2 px-4 text-center">
              <p className="font-mono text-xs text-slate-300">
                Selecione uma rota à esquerda e clique em{" "}
                <span className="text-emerald-300">Executar</span>.
              </p>
              <p className="max-w-sm text-xs leading-relaxed text-slate-400">
                A requisição é disparada de verdade para o servidor do portfólio e o payload JSON
                formatado aparece aqui.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
