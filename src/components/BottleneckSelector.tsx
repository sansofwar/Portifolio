"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

export function BottleneckSelector() {
  const [selectedId, setSelectedId] = useState(portfolioConfig.bottlenecks[0].id);
  const current =
    portfolioConfig.bottlenecks.find((item) => item.id === selectedId) ??
    portfolioConfig.bottlenecks[0];

  return (
    <div className="flex flex-col gap-5">
      <div
        role="tablist"
        aria-label="Selecionar gargalo operacional"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {portfolioConfig.bottlenecks.map((item, index) => {
          const isActive = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(item.id)}
              className={`flex min-h-[48px] items-center justify-between gap-2 rounded-[4px] border px-4 py-2.5 text-left transition-colors ${
                isActive
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)]"
              }`}
            >
              <span className="text-[14px] font-semibold">{item.tabLabel}</span>
              <span
                className={`font-mono-tech text-[11px] ${
                  isActive ? "text-[var(--accent-foreground)]/80" : "text-[var(--text-muted)]"
                }`}
              >
                0{index + 1}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-[4px] border border-[var(--border)] bg-[var(--surface-elevated)] p-5 sm:p-6">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <AlertCircle
                className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.05em] text-[var(--text-muted)]">
                Antes · {current.shortTag}
              </span>
            </div>
            <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              {current.beforeTitle}
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {current.beforePoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 border-t border-[var(--border)] pt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] first:border-t-0 first:pt-0"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono-tech mt-0.5 text-[12px] font-bold text-[var(--text-muted)]"
                  >
                    [x]
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[4px] border border-[var(--border)] border-l-[3px] border-l-[var(--accent)] bg-[var(--surface)] p-5 sm:p-6">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.05em] text-[var(--accent)]">
                Depois · {current.solutionName}
              </span>
            </div>
            <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              {current.afterTitle}
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {current.afterPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 border-t border-[var(--border)] pt-3 text-[15px] leading-relaxed text-[var(--text-primary)] first:border-t-0 first:pt-0"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono-tech mt-0.5 text-[12px] font-bold text-[var(--accent)]"
                  >
                    [ok]
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[38ch] text-[13px] leading-relaxed text-[var(--text-secondary)]">
              {current.solutionSummary}
            </p>
            <a
              href={current.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[4px] bg-[var(--accent)] px-4 text-[14px] font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span>{current.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
