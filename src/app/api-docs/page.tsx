import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";
import { ApiDocsPlayground } from "@/components/ApiDocsPlayground";
import { CommandPaletteLoader } from "@/components/CommandPaletteLoader";
import { Header } from "@/components/Header";
import { API_ENDPOINTS } from "@/lib/portfolio-api-data";

export const metadata: Metadata = {
  title: "API Docs | Endpoints REST",
  description:
    "Documentação interativa dos endpoints REST reais do portfólio de Samuel Vitor: /api/health, /api/profile, /api/projects e /api/contact.",
  alternates: {
    canonical: "/api-docs",
  },
};

export default function ApiDocsPage() {
  return (
    <div id="topo" className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <CommandPaletteLoader />
      <Header />

      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voltar para início</span>
          </Link>

          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary)]/35 bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            GET /api-docs • 200 OK
          </span>
        </div>

        <section className="mt-8 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
            API DO PORTFÓLIO
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            Consulte este portfólio como uma API REST.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Todos os endpoints abaixo respondem em JSON válido direto do servidor Next.js. Clique em{" "}
            <strong className="font-semibold text-[var(--text-primary)]">Executar rota</strong>{" "}
            para testar sob demanda ou copie o comando <code className="font-mono text-xs">curl</code>{" "}
            para rodar no seu terminal.
          </p>
        </section>

        <section className="mt-8">
          <ApiDocsPlayground endpoints={API_ENDPOINTS} />
        </section>
      </main>
    </div>
  );
}
