"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { BrandMark } from "@/components/BrandMark";
import { MediaSlot } from "@/components/MediaSlot";

export function Footer({ hasRaccoonEmblem }: { hasRaccoonEmblem: boolean }) {
  const openPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  const openRaccoonNote = () => {
    window.dispatchEvent(new CustomEvent("open-raccoon-note"));
  };

  return (
    <footer className="mt-20 border-t border-[var(--border-strong)] bg-[var(--surface)]">
      <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="flex flex-col gap-3 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <BrandMark size={26} />
              <span className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                {portfolioConfig.name}
              </span>
              <span className="font-mono-tech text-[12px] text-[var(--text-muted)]">
                · {portfolioConfig.company}
              </span>
            </div>
            <p className="max-w-[46ch] text-[14px] leading-relaxed text-[var(--text-secondary)]">
              Engenharia web, sistemas sob medida e co-fundador da GS Group.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-[13px] font-medium text-[var(--text-secondary)]">
              {portfolioConfig.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center hover:text-[var(--accent)]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 md:col-span-4">
            <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">
              Atalhos &amp; Canais
            </span>
            <button
              type="button"
              onClick={openPalette}
              className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Pressione Ctrl+K para navegar ou mudar tema</span>
            </button>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[var(--text-secondary)]">
              <a
                href={portfolioConfig.gsGroup.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 hover:text-[var(--accent)]"
              >
                <span>GS Group</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={portfolioConfig.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 hover:text-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={portfolioConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 hover:text-[var(--accent)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="font-mono-tech text-[12px] text-[var(--text-muted)]">
              WhatsApp: {portfolioConfig.contact.whatsappDisplay} · E-mail:{" "}
              {portfolioConfig.contact.email}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 md:col-span-3 md:items-end">
            <button
              type="button"
              onClick={openRaccoonNote}
              aria-label="Abrir nota de bastidor do guaxinim"
              className="group flex flex-col items-start gap-2 rounded-[4px] text-left md:items-end md:text-right"
            >
              <div className="w-[96px] overflow-hidden rounded-full transition-opacity group-hover:opacity-90">
                <MediaSlot
                  slot="guaxinim-emblema-editorial.png"
                  available={hasRaccoonEmblem}
                  alt="Selo editorial do guaxinim, assinatura pessoal de Samuel Vitor"
                  aspectClass="aspect-square"
                  label="SV · SELO"
                  compact
                  variant="stamp"
                  imgClassName="h-full w-full object-contain"
                />
              </div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.05em] text-[var(--text-muted)]">
                SIGNATURA · ATENÇÃO AOS DETALHES NO SILÊNCIO
              </span>
            </button>
            <span className="font-mono-tech text-[12px] text-[var(--text-secondary)]">
              Natal, RN · Código próprio
            </span>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border)] pt-6 text-[13px] text-[var(--text-muted)]">
          © 2026 Samuel Vitor · GS Group. Feito com rigor técnico e curiosidade noturna de
          guaxinim.
        </div>
      </div>
    </footer>
  );
}
