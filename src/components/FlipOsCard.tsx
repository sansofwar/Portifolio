"use client";

import { useState } from "react";
import { Gamepad2, RotateCw, Sparkles } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

export function FlipOsCard() {
  const [flipped, setFlipped] = useState(false);
  const { flipOs } = portfolioConfig.lab;

  return (
    <div className="flip-scene min-h-[290px]">
      <div className={`flip-card-inner min-h-[290px] ${flipped ? "is-flipped" : ""}`}>
        <div className="flip-face absolute inset-0 flex flex-col justify-between rounded-xl border border-[var(--accent-indigo)]/35 bg-[var(--surface)] p-6 transition-transform duration-300 hover:-translate-y-0.5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-indigo)]/40 bg-[var(--accent-indigo-soft)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-indigo)]">
                <Gamepad2 className="h-3 w-3" aria-hidden="true" />
                {flipOs.badge}
              </span>

              <button
                type="button"
                onClick={() => setFlipped(true)}
                aria-label="Virar card do Flip OS para ver bastidores"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-indigo)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RotateCw className="h-3 w-3" aria-hidden="true" />
                <span>Virar card</span>
              </button>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {flipOs.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Jogo autoral criado por{" "}
              <strong className="font-semibold text-[var(--text-primary)]">Samuel Vitor</strong> em
              parceria com{" "}
              <strong className="font-semibold text-[var(--text-primary)]">
                Gabriel (Hama Sakis)
              </strong>
              , responsável pelo polimento do jogo. Um laboratório de jogabilidade, identidade
              própria e atenção obsessiva aos detalhes de experiência.
            </p>
          </div>

          <ul className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4 font-mono text-[11px] text-[var(--text-muted)]">
            {flipOs.tags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="flip-face flip-face-back absolute inset-0 flex flex-col justify-between rounded-xl border border-[var(--accent-indigo)]/60 bg-[var(--surface-elevated)] p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-indigo)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {flipOs.backstageTitle}
              </span>

              <button
                type="button"
                onClick={() => setFlipped(false)}
                aria-label="Voltar para a frente do card Flip OS"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-indigo)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RotateCw className="h-3 w-3" aria-hidden="true" />
                <span>Voltar</span>
              </button>
            </div>

            <ul className="mt-5 space-y-3">
              {flipOs.backstagePoints.map((point, idx) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]/90"
                >
                  <span className="mt-0.5 font-mono text-xs text-[var(--accent-indigo)]">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="border-t border-[var(--border)] pt-4 font-mono text-[11px] text-[var(--text-muted)]">
            Criado por Samuel Vitor • Polimento por Gabriel (Hama Sakis)
          </p>
        </div>
      </div>
    </div>
  );
}
