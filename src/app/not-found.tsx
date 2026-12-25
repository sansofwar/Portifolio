import Link from "next/link";
import { ArrowLeft, FolderKanban, MessageCircle, Terminal } from "lucide-react";
import { BrandEmblem } from "@/components/BrandEmblem";
import { portfolioConfig } from "@/config/portfolio";

const NOT_FOUND_PAYLOAD = JSON.stringify(
  {
    status: 404,
    ok: false,
    error: "ENDPOINT_NOT_FOUND",
    message: "Essa rota não existe neste servidor (ou ainda ficou no rascunho do café).",
    availableRoutes: [
      "GET /",
      "GET /api/profile",
      "GET /api/projects",
      "GET /api/health",
      "POST /api/contact",
    ],
  },
  null,
  2
);

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg)] px-5 py-16 text-[var(--text-primary)]">
      <div className="w-full max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 font-mono text-xs font-semibold text-amber-600 dark:text-amber-300">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            404 Not Found
          </span>
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
            <BrandEmblem size="sm" decorative />
            <span>
              {portfolioConfig.name} • {portfolioConfig.company}
            </span>
          </div>
        </div>

        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Rota não encontrada neste servidor.
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Você tentou acessar um endereço que não existe por aqui. Escolha uma das rotas válidas
          abaixo para voltar ao portfólio.
        </p>

        <div className="mt-6 overflow-hidden rounded-xl border border-[var(--border)] bg-[#0C0E14]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-[11px] text-slate-400">
            <span>HTTP/1.1 404 Not Found</span>
            <span>application/json</span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-amber-200/90">
            <code>{NOT_FOUND_PAYLOAD}</code>
          </pre>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--accent-primary-foreground)] transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar para GET /</span>
          </Link>

          <Link
            href="/#sistemas"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60"
          >
            <FolderKanban className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Ver projetos</span>
          </Link>

          <Link
            href="/#contato"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60"
          >
            <MessageCircle className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Ir para contato</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
