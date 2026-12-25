"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  BedDouble,
  CalendarClock,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Fuel,
  Gauge,
  Kanban,
  MessageCircle,
  Sparkles,
  Wrench,
} from "lucide-react";
import { portfolioConfig, type GsSystemItem } from "@/config/portfolio";
import { SpotlightCard } from "./SpotlightCard";

type SystemId = GsSystemItem["id"];

interface SystemTheme {
  pillActive: string;
  dot: string;
  badge: string;
  progressActive: string;
  spotlight: string;
  stageBg: string;
}

const SYSTEM_THEMES: Record<SystemId, SystemTheme> = {
  odo: {
    pillActive:
      "border-sky-500/45 bg-sky-500/12 text-sky-700 dark:text-sky-300",
    dot: "bg-sky-500 dark:bg-sky-400",
    badge:
      "border-sky-500/35 bg-sky-500/12 text-sky-700 dark:text-sky-300",
    progressActive: "bg-sky-500 dark:bg-sky-400",
    spotlight: "rgba(56, 189, 248, 0.14)",
    stageBg:
      "border-sky-500/25 from-slate-950 via-[#0d1321] to-sky-950/60",
  },
  casamare: {
    pillActive:
      "border-teal-500/45 bg-teal-500/12 text-teal-800 dark:text-teal-300",
    dot: "bg-teal-500 dark:bg-teal-400",
    badge:
      "border-teal-500/35 bg-teal-500/12 text-teal-800 dark:text-teal-300",
    progressActive: "bg-teal-500 dark:bg-teal-400",
    spotlight: "rgba(20, 184, 166, 0.14)",
    stageBg:
      "border-teal-500/25 from-stone-950 via-[#141715] to-teal-950/55",
  },
  rumo: {
    pillActive:
      "border-indigo-500/45 bg-indigo-500/12 text-indigo-800 dark:text-indigo-300",
    dot: "bg-indigo-500 dark:bg-indigo-400",
    badge:
      "border-indigo-500/35 bg-indigo-500/12 text-indigo-800 dark:text-indigo-300",
    progressActive: "bg-indigo-500 dark:bg-indigo-400",
    spotlight: "rgba(99, 102, 241, 0.14)",
    stageBg:
      "border-indigo-500/25 from-slate-950 via-[#101325] to-indigo-950/60",
  },
  vertice: {
    pillActive:
      "border-emerald-500/45 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
    dot: "bg-emerald-500 dark:bg-emerald-400",
    badge:
      "border-emerald-500/35 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
    progressActive: "bg-emerald-500 dark:bg-emerald-400",
    spotlight: "rgba(16, 185, 129, 0.14)",
    stageBg:
      "border-teal-500/25 from-stone-950 via-stone-900 to-teal-950/55",
  },
  aura: {
    pillActive:
      "border-violet-500/45 bg-violet-500/12 text-violet-700 dark:text-violet-300",
    dot: "bg-violet-500 dark:bg-violet-400",
    badge:
      "border-violet-500/35 bg-violet-500/12 text-violet-700 dark:text-violet-300",
    progressActive: "bg-violet-500 dark:bg-violet-400",
    spotlight: "rgba(139, 92, 246, 0.14)",
    stageBg:
      "border-violet-500/25 from-slate-950 via-slate-900 to-violet-950/55",
  },
  pulso: {
    pillActive:
      "border-amber-500/45 bg-amber-500/12 text-amber-800 dark:text-amber-300",
    dot: "bg-amber-500 dark:bg-amber-400",
    badge:
      "border-amber-500/35 bg-amber-500/12 text-amber-800 dark:text-amber-300",
    progressActive: "bg-amber-500 dark:bg-amber-400",
    spotlight: "rgba(245, 158, 11, 0.14)",
    stageBg:
      "border-amber-500/25 from-slate-950 via-slate-900 to-amber-950/45",
  },
  norteclima: {
    pillActive:
      "border-cyan-500/45 bg-cyan-500/12 text-cyan-800 dark:text-cyan-300",
    dot: "bg-cyan-500 dark:bg-cyan-400",
    badge:
      "border-cyan-500/35 bg-cyan-500/12 text-cyan-800 dark:text-cyan-300",
    progressActive: "bg-cyan-500 dark:bg-cyan-400",
    spotlight: "rgba(6, 182, 212, 0.14)",
    stageBg:
      "border-cyan-500/25 from-slate-950 via-slate-900 to-cyan-950/55",
  },
};

function ProductPreview({ id }: { id: SystemId }) {
  if (id === "odo") {
    return (
      <div className="space-y-3 text-slate-100">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-sky-400 ring-1 ring-sky-400/30">
              <Gauge className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-bold leading-none">Odô • PWA iOS &amp; Android</p>
              <p className="mt-0.5 font-mono text-[10px] text-slate-400">VW Polo 200 TSI • 2021</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Gemini Vision
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-7 rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>Odômetro atual</span>
              <span className="inline-flex items-center gap-1 text-sky-300">
                <Camera className="h-3 w-3" aria-hidden="true" />
                Foto IA
              </span>
            </div>
            <p className="mt-1 font-mono text-xl font-bold tracking-tight text-white tabular-nums">
              48.250 km
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center font-mono text-[10px] tabular-nums">
              <div className="rounded-lg border border-red-500/30 bg-red-500/15 py-1 text-red-300">
                <span className="block text-xs font-bold">1</span>
                Atrasada
              </div>
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/15 py-1 text-amber-300">
                <span className="block text-xs font-bold">2</span>
                Próximas
              </div>
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/15 py-1 text-emerald-300">
                <span className="block text-xs font-bold">5</span>
                Em dia
              </div>
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div>
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <Fuel className="h-3 w-3 text-sky-400" aria-hidden="true" />
                <span>Média real</span>
              </div>
              <p className="mt-0.5 font-mono text-lg font-bold text-sky-300 tabular-nums">
                13,8 km/L
              </p>
              <p className="font-mono text-[10px] text-slate-400 tabular-nums">
                R$ 0,43 / km
              </p>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/12 px-2 py-1.5">
              <p className="text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
                Termômetro Preço Justo
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-emerald-100">
                Orçamento dentro da faixa
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-slate-300">
            <FileText className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            Passaporte de Revenda PDF • Score 94%
          </span>
          <span className="font-mono text-[10px] text-sky-300">53+ carros + 109 FIPE</span>
        </div>
      </div>
    );
  }

  if (id === "casamare") {
    return (
      <div className="space-y-3 text-slate-100">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/20 text-teal-300 ring-1 ring-teal-400/30">
              <BedDouble className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-bold leading-none">Casa Maré • Hotel Boutique</p>
              <p className="mt-0.5 font-mono text-[10px] text-slate-400">Visão Hóspede + Recepção (/entrar)</p>
            </div>
          </div>
          <span className="rounded-full bg-teal-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-teal-300">
            RES-2026-0041
          </span>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-white">Suíte Mar Panorâmica</span>
            <span className="font-mono text-[10px] text-teal-300 tabular-nums">3 noites • Café incluso</span>
          </div>
          <div className="mt-2.5 grid grid-cols-7 gap-1 text-center font-mono text-[9px] tabular-nums">
            {["12", "13", "14", "15", "16", "17", "18"].map((day, idx) => (
              <div
                key={day}
                className={`rounded py-1 ${
                  idx >= 2 && idx <= 4
                    ? "border border-teal-400/50 bg-teal-500/25 font-bold text-white"
                    : idx === 1
                      ? "bg-white/5 text-slate-500 line-through"
                      : "bg-white/[0.04] text-slate-300"
                }`}
              >
                {day}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-slate-300">
            Timeline 7 dias na recepção
          </div>
          <div className="rounded-lg border border-teal-500/30 bg-teal-500/15 px-2.5 py-2 text-teal-300">
            Voucher imprimível pronto
          </div>
        </div>
      </div>
    );
  }

  if (id === "rumo") {
    return (
      <div className="space-y-3 text-slate-100">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/30">
              <Kanban className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-bold leading-none">Rumo CRM • Funil Comercial</p>
              <p className="mt-0.5 font-mono text-[10px] text-slate-400">Kanban 4 etapas + Proposta WhatsApp</p>
            </div>
          </div>
          <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-300">
            4 etapas
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <span className="text-slate-400">Novo Lead</span>
            <p className="mt-1 font-sans text-[11px] font-semibold text-white">Clínica Sol</p>
            <p className="mt-0.5 text-indigo-300 tabular-nums">R$ 2.800</p>
          </div>
          <div className="rounded-xl border border-indigo-400/35 bg-indigo-500/15 p-2.5">
            <span className="text-indigo-200">Orçamento</span>
            <p className="mt-1 font-sans text-[11px] font-semibold text-white">Auto Center</p>
            <p className="mt-0.5 text-white tabular-nums">R$ 4.200</p>
          </div>
          <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/12 p-2.5">
            <span className="text-emerald-300">Fechado</span>
            <p className="mt-1 font-sans text-[11px] font-semibold text-white">Studio Bela</p>
            <p className="mt-0.5 text-emerald-200 tabular-nums">R$ 3.500</p>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px]">
          <span className="text-slate-300">Proposta pronta para WhatsApp</span>
          <span className="font-mono text-[10px] text-emerald-300">wa.me preenchido →</span>
        </div>
      </div>
    );
  }

  if (id === "vertice") {
    return (
      <div className="space-y-3 text-slate-100">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/20 text-teal-300 ring-1 ring-teal-400/30">
              <Wrench className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-bold leading-none">Vértice OS • Bancada</p>
              <p className="mt-0.5 font-mono text-[10px] text-slate-400">OS GS-2026-0012 • MacBook Pro</p>
            </div>
          </div>
          <span className="rounded-full bg-teal-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-teal-300">
            Etapa 2 de 3
          </span>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-teal-300">Em andamento</span>
            <span className="font-mono text-[10px] text-slate-400 tabular-nums">66% concluído</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-teal-500 to-emerald-400" />
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2 font-mono text-[10px]">
            <div className="rounded-lg bg-emerald-500/15 px-2 py-1 text-emerald-300">1. Análise ✓</div>
            <div className="rounded-lg border border-teal-400/40 bg-teal-500/20 px-2 py-1 text-white">2. Bancada</div>
            <div className="rounded-lg bg-white/5 px-2 py-1 text-slate-400">3. Concluído</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 font-mono text-[11px] tabular-nums">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <span className="text-[10px] text-slate-400">Em análise</span>
            <p className="mt-0.5 text-base font-bold text-amber-300">04</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <span className="text-[10px] text-slate-400">Na bancada</span>
            <p className="mt-0.5 text-base font-bold text-sky-300">07</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <span className="text-[10px] text-slate-400">Concluídas</span>
            <p className="mt-0.5 text-base font-bold text-emerald-300">19</p>
          </div>
        </div>
      </div>
    );
  }

  if (id === "aura") {
    return (
      <div className="space-y-3 text-slate-100">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300 ring-1 ring-violet-400/30">
              <CalendarClock className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-bold leading-none">Aura Agenda • Recepção</p>
              <p className="mt-0.5 font-mono text-[10px] text-slate-400">Fluxo em 4 passos • Zero choque</p>
            </div>
          </div>
          <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-violet-300">
            AG-2026-0118
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-[10px]">
          {["09:00", "10:30", "14:00", "16:00"].map((slot, idx) => (
            <div
              key={slot}
              className={`rounded-lg border py-1.5 font-semibold ${
                idx === 1
                  ? "border-violet-400 bg-violet-500/25 text-white"
                  : "border-white/10 bg-white/[0.04] text-slate-300"
              }`}
            >
              {slot}
            </div>
          ))}
        </div>

        <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-white">Limpeza de Pele + Dra. Camila</span>
            <span className="font-mono text-violet-300 tabular-nums">R$ 180,00</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>50 min • Confirmação via WhatsApp</span>
            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
              Confirmado
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "pulso") {
    return (
      <div className="space-y-3 text-slate-100">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/30">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-bold leading-none">Pulso Estoque • Operação</p>
              <p className="mt-0.5 font-mono text-[10px] text-slate-400">Baixa automática + Exportação CSV</p>
            </div>
          </div>
          <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
            2 alertas críticos
          </span>
        </div>

        <div className="flex h-20 items-end gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3">
          {[42, 68, 54, 88, 74, 92, 36].map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={`w-full rounded-t-md ${
                  i === 6
                    ? "bg-amber-400"
                    : i % 2 === 0
                      ? "bg-emerald-400/85"
                      : "bg-indigo-400/80"
                }`}
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-xl border border-amber-400/35 bg-amber-500/15 px-3 py-2 text-xs">
          <span className="font-semibold text-amber-200">
            Cabo HDMI 2.1 • Saldo 2 un. (mín. 5)
          </span>
          <span className="rounded-md bg-amber-400 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-950">
            Pedir reposição
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 text-slate-100">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
          <div>
            <p className="font-display text-xs font-bold leading-none">NorteClima • Landing Comercial</p>
            <p className="mt-0.5 font-mono text-[10px] text-slate-400">Simulador instantâneo + WhatsApp</p>
          </div>
        </div>
        <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
          ORC-2026-0042
        </span>
      </div>

      <div className="rounded-xl border border-cyan-400/25 bg-gradient-to-r from-cyan-500/15 to-emerald-500/10 p-3">
        <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
          Estimativa em tempo real
        </p>
        <p className="mt-1 font-display text-xl font-extrabold text-white tabular-nums">
          R$ 580,00 a R$ 720,00
        </p>
        <p className="mt-0.5 text-[11px] text-slate-300">
          Instalação Split 12.000 BTUs • 2 unidades • Atendimento esta semana
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-slate-300">
          Bento Grid interativo
        </div>
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-2 text-emerald-300">
          Envio pronto WhatsApp →
        </div>
      </div>
    </div>
  );
}

export function ProjectsShowcase() {
  const systems = portfolioConfig.gsGroup.systems;
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);

  const scrollToIndex = useCallback(
    (targetIndex: number) => {
      const total = systems.length;
      const bounded = ((targetIndex % total) + total) % total;
      setActiveIndex(bounded);

      const track = trackRef.current;
      const slide = slideRefs.current[bounded];
      if (!track || !slide) return;

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      track.scrollTo({
        left: slide.offsetLeft - track.offsetLeft,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [systems.length]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
            bestEntry = entry;
          }
        }
        if (bestEntry) {
          const idxAttr = bestEntry.target.getAttribute("data-slide-index");
          const parsed = idxAttr ? Number.parseInt(idxAttr, 10) : NaN;
          if (Number.isFinite(parsed)) {
            setActiveIndex(parsed);
          }
        }
      },
      { root: track, threshold: 0.6 }
    );

    for (const slide of slideRefs.current) {
      if (slide) observer.observe(slide);
    }

    return () => observer.disconnect();
  }, []);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToIndex(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToIndex(activeIndex - 1);
    }
  }

  const totalFormatted = String(systems.length).padStart(2, "0");

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Vitrine de projetos"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="mt-8 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/50 focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)]"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Selecione um projeto
          </span>

          <div className="flex shrink-0 items-center gap-3">
            <span
              aria-live="polite"
              className="font-mono text-xs font-semibold tabular-nums text-[var(--text-muted)]"
            >
              <span className="text-[var(--text-primary)]">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>{" "}
              / {totalFormatted}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Projeto anterior"
                onClick={() => scrollToIndex(activeIndex - 1)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Próximo projeto"
                onClick={() => scrollToIndex(activeIndex + 1)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
          {systems.map((system, index) => {
            const isActive = index === activeIndex;
            const theme = SYSTEM_THEMES[system.id];
            return (
              <button
                key={system.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => scrollToIndex(index)}
                className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-xs font-semibold transition-colors motion-reduce:transition-none ${
                  isActive
                    ? theme.pillActive
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive ? theme.dot : "bg-[var(--text-muted)]/50"
                  }`}
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] opacity-80">{system.code}</span>
                <span>{system.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mt-5 flex touch-pan-x snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth motion-reduce:scroll-auto"
      >
        {systems.map((system, index) => {
          const theme = SYSTEM_THEMES[system.id];
          return (
            <div
              key={system.id}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              data-slide-index={index}
              className="w-full shrink-0 snap-center"
            >
              <SpotlightCard
                spotlightColor={theme.spotlight}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7"
              >
                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-6">
                    <div
                      className={`rounded-2xl border bg-gradient-to-br p-4 shadow-lg sm:p-5 ${theme.stageBg}`}
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-white/25" />
                          <span className="h-2 w-2 rounded-full bg-white/25" />
                          <span className="h-2 w-2 rounded-full bg-white/25" />
                        </div>
                        <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-200">
                          {system.segment}
                        </span>
                      </div>
                      <ProductPreview id={system.id} />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-4 lg:col-span-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${theme.badge}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${theme.dot}`}
                          aria-hidden="true"
                        />
                        {system.badge}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        APP {system.code}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                        {system.name}: {system.subtitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {system.painHook}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {system.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            {metric.label}
                          </p>
                          <p className="mt-0.5 font-mono text-xs font-bold text-[var(--text-primary)] tabular-nums sm:text-sm">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <ul className="space-y-1.5">
                      {system.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                      <a
                        href={system.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 text-sm font-semibold text-[var(--accent-primary-foreground)] transition-opacity hover:opacity-90"
                      >
                        <span>Abrir sistema</span>
                        <ExternalLink
                          className="interactive-arrow h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </a>

                      <Link
                        href={`/projetos/${system.slug}`}
                        className="group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60"
                      >
                        <span>Estudo de caso</span>
                        <ArrowUpRight className="interactive-arrow h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                      </Link>
                    </div>

                    <a
                      href={system.whatsappFallbackUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 self-start font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span>Quero um projeto parecido no WhatsApp</span>
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {systems.map((system, index) => {
          const isActive = index === activeIndex;
          const theme = SYSTEM_THEMES[system.id];
          return (
            <button
              key={system.id}
              type="button"
              aria-label={`Ir para ${system.name}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => scrollToIndex(index)}
              className="flex min-h-[32px] cursor-pointer items-center px-1"
            >
              <span
                className={`h-2 rounded-full transition-all duration-200 motion-reduce:transition-none ${
                  isActive
                    ? `w-8 ${theme.progressActive}`
                    : "w-2 bg-[var(--border)] hover:bg-[var(--text-muted)]"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
