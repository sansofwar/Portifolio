"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Sparkles, XCircle } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SpotlightCard } from "./SpotlightCard";

export function BottleneckSelector() {
  const [activeId, setActiveId] = useState<string>(portfolioConfig.bottlenecks[0].id);

  const active =
    portfolioConfig.bottlenecks.find((item) => item.id === activeId) ??
    portfolioConfig.bottlenecks[0];

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Escolha o gargalo que trava sua operação"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {portfolioConfig.bottlenecks.map((item, idx) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${item.id}`}
              id={`tab-${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`group flex flex-col items-start rounded-lg border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                isSelected
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--text-primary)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]/60 hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                0{idx + 1} • {item.shortTag}
              </span>
              <span className="mt-1.5 text-sm font-semibold leading-snug">
                {item.tabLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        id={`panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${active.id}`}
        className="panel-enter mt-5"
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-amber)]">
                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Antes • No improviso
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">Gargalo atual</span>
            </div>

            <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
              {active.beforeTitle}
            </h3>

            <ul className="mt-4 space-y-3">
              {active.beforePoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-mono text-xs font-semibold text-[var(--accent-amber)]"
                  >
                    ×
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <SpotlightCard className="border-[var(--accent-primary)]/50 bg-[var(--surface)] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Depois • Especialidade da casa
              </span>
              <span className="rounded-full border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                GS Group
              </span>
            </div>

            <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
              {active.afterTitle}
            </h3>

            <ul className="mt-4 space-y-3">
              {active.afterPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]/90"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-mono text-xs font-semibold text-[var(--accent-primary)]"
                  >
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>

        <div className="mt-4 flex flex-col gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Como a GS Group resolve: {active.solutionName}</span>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">{active.solutionSummary}</p>
          </div>

          <a
            href={active.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
          >
            <span>{active.ctaLabel}</span>
            <ArrowUpRight className="interactive-arrow h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
