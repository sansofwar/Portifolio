import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[72svh] w-full max-w-[760px] flex-col justify-center px-4 py-14 sm:px-6">
      <div className="rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8">
        <span className="font-mono-tech inline-flex rounded-[4px] bg-[var(--accent-soft)] px-2.5 py-1 text-[12px] font-bold text-[var(--accent)]">
          Erro 404
        </span>

        <h1 className="font-display mt-4 text-[clamp(1.875rem,4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
          Essa página não existe por aqui.
        </h1>

        <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
          O endereço que você procurou pode ter mudado de lugar ou nunca foi publicado. Use um
          dos atalhos abaixo para voltar ao portfólio.
        </p>

        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] bg-[var(--accent)] px-5 text-[14px] font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Voltar para o início
          </Link>
          <Link
            href="/#projetos"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Ver projetos
          </Link>
          <a
            href={portfolioConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>Falar no WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
