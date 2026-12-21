"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CalendarCheck2,
  Check,
  Download,
  Minus,
  RotateCcw,
  Wrench,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SpotlightCard } from "./SpotlightCard";

const VERTICE_STEPS = [
  {
    label: "Recebida",
    progress: 34,
    tone: "text-[var(--accent-indigo)] border-[var(--accent-indigo)]/40 bg-[var(--accent-indigo-soft)]",
    publicNote: "Aparelho na bancada, diagnóstico em andamento.",
  },
  {
    label: "Em bancada",
    progress: 68,
    tone: "text-[var(--accent-amber)] border-[var(--accent-amber)]/40 bg-[var(--accent-amber-soft)]",
    publicNote: "Troca de tela em execução com peças testadas.",
  },
  {
    label: "Pronta",
    progress: 100,
    tone: "text-[var(--accent-primary)] border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)]",
    publicNote: "Pronto para retirada no balcão • Comprovante liberado.",
  },
] as const;

const AURA_SLOTS = ["09:00", "10:30", "14:00"] as const;

function VerticeMiniSimulator() {
  const [stepIndex, setStepIndex] = useState(1);
  const current = VERTICE_STEPS[stepIndex];

  function handleAdvance() {
    setStepIndex((prev) => (prev + 1) % VERTICE_STEPS.length);
  }

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
          <Wrench className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
          <span>Vértice OS • Bancada</span>
        </div>
        <button
          type="button"
          onClick={handleAdvance}
          className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
        >
          Avançar status →
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {VERTICE_STEPS.map((step, idx) => {
          const isCurrent = idx === stepIndex;
          return (
            <button
              key={step.label}
              type="button"
              onClick={() => setStepIndex(idx)}
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-all cursor-pointer ${
                isCurrent
                  ? step.tone
                  : "border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {step.label}
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-md border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="font-medium text-[var(--text-primary)]">
            OS-2026-0142 • Troca de tela
          </span>
          <span className={`rounded border px-1.5 py-0.5 text-[10px] ${current.tone}`}>
            {current.label}
          </span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
          <div
            className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-300"
            style={{ width: `${current.progress}%` }}
          />
        </div>
        <p className="mt-2 font-mono text-[10px] text-[var(--text-muted)]" aria-live="polite">
          Consulta pública: {current.publicNote}
        </p>
      </div>
    </div>
  );
}

function AuraMiniSimulator() {
  const [selectedSlot, setSelectedSlot] = useState<(typeof AURA_SLOTS)[number]>("10:30");

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
          <CalendarCheck2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
          <span>Aura Agenda • Clínica &amp; Studio</span>
        </div>
        <span className="font-mono text-[10px] text-[var(--text-muted)]">Clique num horário</span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {AURA_SLOTS.map((slot) => {
          const active = slot === selectedSlot;
          return (
            <button
              key={slot}
              type="button"
              onClick={() => setSelectedSlot(slot)}
              className={`rounded-md border py-2 font-mono text-xs font-medium transition-all cursor-pointer ${
                active
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {slot}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="mt-3 flex items-center justify-between gap-2 rounded-md border border-[var(--accent-primary)]/35 bg-[var(--accent-primary-soft)] px-3 py-2.5"
      >
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-medium text-[var(--accent-primary)]">
            AG-2026-0084 • Confirmado às {selectedSlot}
          </p>
          <p className="truncate font-mono text-[10px] text-[var(--text-secondary)]">
            Lembrete pronto via WhatsApp • Sem choque de agenda
          </p>
        </div>
        <Check className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
      </div>
    </div>
  );
}

function PulsoMiniSimulator() {
  const INITIAL_STOCK = 5;
  const MIN_STOCK = 4;
  const [stock, setStock] = useState(INITIAL_STOCK);

  const isLow = stock <= MIN_STOCK;
  const isZero = stock === 0;
  const percent = Math.round((stock / 8) * 100);

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
          <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
          <span>Pulso Estoque • Operação</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
            PED-2026-0042 • Pronto
          </span>
          <span className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
            <Download className="h-2.5 w-2.5" aria-hidden="true" />
            CSV
          </span>
        </div>
      </div>

      <div className="mt-3.5 rounded-md border border-[var(--border)] bg-[var(--surface)] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
              Cabo USB-C Reforçado 2m
            </p>
            <p className="font-mono text-[10px] text-[var(--text-muted)]">
              SKU-USB2M • Estoque mínimo: {MIN_STOCK} un
            </p>
          </div>

          <div aria-live="polite">
            {isLow ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-amber)]/50 bg-[var(--accent-amber-soft)] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--accent-amber)]">
                <AlertTriangle className="h-3 w-3 animate-pulse" aria-hidden="true" />
                {isZero ? "Estoque zerado!" : "Reposição mínima!"}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--accent-primary)]">
                Saldo saudável
              </span>
            )}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--border)]">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isLow ? "bg-[var(--accent-amber)]" : "bg-[var(--accent-primary)]"
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="w-12 text-right font-mono text-xs font-bold text-[var(--text-primary)]">
            {stock} un
          </span>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isZero}
              onClick={() => setStock((prev) => Math.max(0, prev - 1))}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              <Minus className="h-3 w-3" aria-hidden="true" />
              <span>1 unidade</span>
            </button>

            <button
              type="button"
              onClick={() => setStock(INITIAL_STOCK)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Resetar</span>
            </button>
          </div>

          <span className="font-mono text-[10px] text-[var(--text-muted)]">
            Teste a baixa automática ao vivo
          </span>
        </div>
      </div>
    </div>
  );
}

export function SystemsBentoGrid() {
  const [vertice, aura, pulso] = portfolioConfig.gsGroup.systems;

  return (
    <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
      <SpotlightCard className="p-6 lg:col-span-6">
        <div className="flex h-full flex-col justify-between gap-6">
          <div>
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="rounded-full border border-[var(--accent-primary)]/35 bg-[var(--accent-primary-soft)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                Serviço GS Group
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {vertice.segment}
              </span>
            </div>

            <VerticeMiniSimulator />

            <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {vertice.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {vertice.painHook}
            </p>

            <ul className="mt-4 space-y-2">
              {vertice.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                >
                  <span aria-hidden="true" className="mt-0.5 text-[var(--accent-primary)]">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[var(--border)] pt-4">
            <a
              href={vertice.url ?? vertice.whatsappFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] transition-opacity hover:opacity-85"
            >
              <span>{vertice.url ? "Abrir demo ao vivo" : "Quero um sistema assim"}</span>
              <ArrowUpRight className="interactive-arrow h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </SpotlightCard>

      <SpotlightCard className="p-6 lg:col-span-6">
        <div className="flex h-full flex-col justify-between gap-6">
          <div>
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="rounded-full border border-[var(--accent-primary)]/35 bg-[var(--accent-primary-soft)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                Serviço GS Group
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {aura.segment}
              </span>
            </div>

            <AuraMiniSimulator />

            <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {aura.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {aura.painHook}
            </p>

            <ul className="mt-4 space-y-2">
              {aura.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                >
                  <span aria-hidden="true" className="mt-0.5 text-[var(--accent-primary)]">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[var(--border)] pt-4">
            <a
              href={aura.url ?? aura.whatsappFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] transition-opacity hover:opacity-85"
            >
              <span>{aura.url ? "Abrir demo ao vivo" : "Quero um sistema assim"}</span>
              <ArrowUpRight className="interactive-arrow h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </SpotlightCard>

      <SpotlightCard className="p-6 sm:p-7 lg:col-span-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[var(--accent-primary)]/35 bg-[var(--accent-primary-soft)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                Serviço GS Group
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {pulso.segment}
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[1.75rem]">
              {pulso.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {pulso.painHook}
            </p>

            <ul className="mt-4 space-y-2">
              {pulso.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                >
                  <span aria-hidden="true" className="mt-0.5 text-[var(--accent-primary)]">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <a
                href={pulso.url ?? pulso.whatsappFallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] transition-opacity hover:opacity-85"
              >
                <span>{pulso.url ? "Abrir demo ao vivo" : "Quero um sistema assim"}</span>
                <ArrowUpRight className="interactive-arrow h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <PulsoMiniSimulator />
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}
