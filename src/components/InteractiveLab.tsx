"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Copy,
  Fuel,
  Gauge,
  MessageCircle,
  Plus,
  RotateCcw,
  Sparkles,
  Terminal,
  Trash2,
  Wrench,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/portfolio";
import { RestApiExplorer } from "./RestApiExplorer";
import { SpotlightCard } from "./SpotlightCard";

type LabTabId = "api" | "odo" | "vertice" | "roi";

function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

function formatBRLFull(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
}

const ODO_SCHEDULES = [
  { id: "oil", title: "Óleo 5W-40 + Filtro", lastKm: 40000, intervalKm: 10000, warnKm: 1500 },
  { id: "air", title: "Filtro de ar e cabine", lastKm: 35000, intervalKm: 15000, warnKm: 2000 },
  { id: "brake", title: "Pastilhas de freio", lastKm: 25000, intervalKm: 30000, warnKm: 3000 },
  { id: "spark", title: "Velas e correia", lastKm: 10000, intervalKm: 45000, warnKm: 3500 },
] as const;

function OdoLabApp() {
  const [odometerKm, setOdometerKm] = useState(48600);
  const [tripKm, setTripKm] = useState(490);
  const [liters, setLiters] = useState(36);
  const [fuelPaid, setFuelPaid] = useState(215);

  const computedSchedules = useMemo(() => {
    return ODO_SCHEDULES.map((item) => {
      const nextDueKm = item.lastKm + item.intervalKm;
      const remainingKm = nextDueKm - odometerKm;
      const progress = Math.min(
        100,
        Math.max(4, Math.round(((odometerKm - item.lastKm) / item.intervalKm) * 100))
      );
      const status: "OVERDUE" | "DUE_SOON" | "OK" =
        remainingKm <= 0
          ? "OVERDUE"
          : remainingKm <= item.warnKm
            ? "DUE_SOON"
            : "OK";
      return { ...item, nextDueKm, remainingKm, progress, status };
    });
  }, [odometerKm]);

  const counts = useMemo(() => {
    return computedSchedules.reduce(
      (acc, item) => {
        if (item.status === "OVERDUE") acc.overdue += 1;
        else if (item.status === "DUE_SOON") acc.dueSoon += 1;
        else acc.ok += 1;
        return acc;
      },
      { overdue: 0, dueSoon: 0, ok: 0 }
    );
  }, [computedSchedules]);

  const kmPerLiter = liters > 0 ? tripKm / liters : 0;
  const costPerKm = tripKm > 0 ? fuelPaid / tripKm : 0;
  const efficiencyPct = Math.min(100, Math.max(15, Math.round((kmPerLiter / 18) * 100)));

  const copilotTip = useMemo(() => {
    if (counts.overdue > 0) {
      const first = computedSchedules.find((s) => s.status === "OVERDUE");
      return `Atenção: "${first?.title}" já passou do limite em ${Math.abs(first?.remainingKm ?? 0).toLocaleString("pt-BR")} km. Agende a troca para evitar desgaste acumulado.`;
    }
    if (counts.dueSoon > 0) {
      const first = computedSchedules.find((s) => s.status === "DUE_SOON");
      return `Preventiva próxima: faltam ${first?.remainingKm.toLocaleString("pt-BR")} km para "${first?.title}". Boa hora para cotar no Termômetro de Preço Justo.`;
    }
    if (kmPerLiter < 9.5) {
      return `Revisões em dia, mas o consumo (${kmPerLiter.toFixed(1).replace(".", ",")} km/L) está abaixo da média do modelo. Vale conferir calibragem e filtro de ar.`;
    }
    return `Tudo em dia no semáforo e consumo saudável (${kmPerLiter.toFixed(1).replace(".", ",")} km/L). Seu Passaporte de Revenda mantém score máximo.`;
  }, [counts, computedSchedules, kmPerLiter]);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-sky-500">
              VW Polo 200 TSI • Semáforo de revisões
            </p>
            <p className="mt-0.5 font-mono text-2xl font-extrabold text-[var(--text-primary)] tabular-nums">
              {odometerKm.toLocaleString("pt-BR")} km
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOdometerKm(48600)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Resetar
          </button>
        </div>

        <div className="space-y-2">
          <input
            type="range"
            aria-label="Simular quilometragem do odômetro"
            min={42000}
            max={60000}
            step={200}
            value={odometerKm}
            onChange={(e) => setOdometerKm(Number(e.target.value))}
            className="w-full accent-sky-500"
          />
          <div className="flex flex-wrap gap-1.5">
            {[500, 2500, 5000].map((delta) => (
              <button
                key={delta}
                type="button"
                onClick={() => setOdometerKm((prev) => Math.min(60000, prev + delta))}
                className="cursor-pointer rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--text-primary)] tabular-nums hover:border-sky-500/60"
              >
                +{delta.toLocaleString("pt-BR")} km
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs tabular-nums">
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 py-2 text-red-500 dark:text-red-400">
            <span className="block text-base font-bold">{counts.overdue}</span>
            <span className="text-[10px]">Atrasadas</span>
          </div>
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 py-2 text-amber-600 dark:text-amber-400">
            <span className="block text-base font-bold">{counts.dueSoon}</span>
            <span className="text-[10px]">Próximas</span>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 py-2 text-emerald-600 dark:text-emerald-400">
            <span className="block text-base font-bold">{counts.ok}</span>
            <span className="text-[10px]">Em dia</span>
          </div>
        </div>

        <div className="space-y-2.5">
          {computedSchedules.map((item) => {
            const barClass =
              item.status === "OVERDUE"
                ? "bg-red-500"
                : item.status === "DUE_SOON"
                  ? "bg-amber-500"
                  : "bg-emerald-500";
            const badgeClass =
              item.status === "OVERDUE"
                ? "text-red-500 dark:text-red-400"
                : item.status === "DUE_SOON"
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-emerald-600 dark:text-emerald-400";

            return (
              <div
                key={item.id}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">{item.title}</span>
                  <span className={`font-mono text-[11px] font-semibold tabular-nums ${badgeClass}`}>
                    {item.remainingKm <= 0
                      ? `Passou ${Math.abs(item.remainingKm).toLocaleString("pt-BR")} km`
                      : `Faltam ${item.remainingKm.toLocaleString("pt-BR")} km`}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 motion-reduce:transition-none ${barClass}`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5 lg:col-span-5">
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-sky-500">
            <Fuel className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Simulador de abastecimento</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <label className="space-y-1">
              <span className="block text-[11px] text-[var(--text-muted)]">Rodados (km)</span>
              <input
                type="number"
                min={50}
                max={1200}
                value={tripKm}
                onChange={(e) => setTripKm(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 font-mono text-xs font-bold text-[var(--text-primary)] tabular-nums outline-none focus:border-sky-500"
              />
            </label>
            <label className="space-y-1">
              <span className="block text-[11px] text-[var(--text-muted)]">Litros (L)</span>
              <input
                type="number"
                min={5}
                max={120}
                value={liters}
                onChange={(e) => setLiters(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 font-mono text-xs font-bold text-[var(--text-primary)] tabular-nums outline-none focus:border-sky-500"
              />
            </label>
            <label className="space-y-1">
              <span className="block text-[11px] text-[var(--text-muted)]">Pago (R$)</span>
              <input
                type="number"
                min={20}
                max={1000}
                value={fuelPaid}
                onChange={(e) => setFuelPaid(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 font-mono text-xs font-bold text-[var(--text-primary)] tabular-nums outline-none focus:border-sky-500"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
              <span className="text-[11px] text-[var(--text-muted)]">Consumo médio</span>
              <p className="mt-1 font-mono text-xl font-extrabold text-sky-500 tabular-nums">
                {kmPerLiter.toFixed(1).replace(".", ",")} km/L
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
              <span className="text-[11px] text-[var(--text-muted)]">Custo por km</span>
              <p className="mt-1 font-mono text-xl font-extrabold text-[var(--text-primary)] tabular-nums">
                {formatBRLFull(costPerKm)}
              </p>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-mono text-[10px] text-[var(--text-muted)]">
              <span>Eficiência do tanque</span>
              <span className="tabular-nums">{efficiencyPct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--border)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all duration-300 motion-reduce:transition-none"
                style={{ width: `${efficiencyPct}%` }}
              />
            </div>
          </div>
        </div>

        <div
          aria-live="polite"
          className="rounded-xl border border-sky-500/35 bg-sky-500/10 p-3.5 text-xs leading-relaxed text-[var(--text-primary)]"
        >
          <p className="mb-1 inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-500">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Alerta Copiloto Gemini
          </p>
          <p className="text-[var(--text-secondary)]">{copilotTip}</p>
        </div>
      </div>
    </div>
  );
}

interface OsBudgetItem {
  id: string;
  label: string;
  value: number;
}

const OS_STAGES = [
  {
    id: "ANALISE",
    label: "Em análise",
    progress: 33,
    sla: "SLA Triagem: 2h",
    publicMessage: "Equipamento em diagnóstico técnico na bancada.",
  },
  {
    id: "EM_ANDAMENTO",
    label: "Em andamento",
    progress: 66,
    sla: "SLA Reparo: Hoje 17h",
    publicMessage: "Troca de componentes e testes térmicos em execução.",
  },
  {
    id: "CONCLUIDO",
    label: "Concluído",
    progress: 100,
    sla: "Pronto para entrega",
    publicMessage: "Serviço finalizado com garantia de 90 dias. Comprovante A4 liberado.",
  },
] as const;

const OS_PRESETS = [
  { label: "Limpeza térmica + pasta", value: 140 },
  { label: "SSD NVMe 500GB", value: 290 },
  { label: "Bateria original", value: 380 },
] as const;

function VerticeLabApp() {
  const [stageIndex, setStageIndex] = useState(1);
  const [items, setItems] = useState<OsBudgetItem[]>([
    { id: "1", label: "Tela IPS Full HD 14\"", value: 520 },
    { id: "2", label: "Mão de obra técnica", value: 160 },
  ]);
  const [newLabel, setNewLabel] = useState("");
  const [newValue, setNewValue] = useState("");

  const stage = OS_STAGES[stageIndex];
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  function addItem(label: string, value: number) {
    if (!label.trim() || !Number.isFinite(value) || value <= 0) return;
    setItems((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random()}`, label: label.trim(), value },
    ]);
  }

  function handleCustomAdd(event: React.FormEvent) {
    event.preventDefault();
    const parsed = Number.parseFloat(newValue.replace(",", "."));
    if (!newLabel.trim() || !Number.isFinite(parsed) || parsed <= 0) return;
    addItem(newLabel, parsed);
    setNewLabel("");
    setNewValue("");
  }

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
              Painel da Bancada • OS GS-2026-0142
            </p>
            <p className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">
              Notebook Dell Latitude 5420
            </p>
          </div>
          <span className="rounded-full border border-[var(--accent-primary)]/35 bg-[var(--accent-primary-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
            {stage.sla}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {OS_STAGES.map((st, idx) => {
            const active = idx === stageIndex;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStageIndex(idx)}
                className={`min-h-[40px] cursor-pointer rounded-lg border px-2 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {idx + 1}. {st.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Peças e mão de obra
          </p>
          <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)]">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 px-3 py-2 text-xs"
              >
                <span className="truncate font-medium text-[var(--text-primary)]">{item.label}</span>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                    {formatBRLFull(item.value)}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remover ${item.label}`}
                    onClick={() => setItems((prev) => prev.filter((i) => i.id !== item.id))}
                    className="cursor-pointer rounded p-1 text-[var(--text-muted)] hover:text-red-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {OS_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => addItem(preset.label, preset.value)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
              >
                <Plus className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
                {preset.label} ({formatBRL(preset.value)})
              </button>
            ))}
          </div>

          <form onSubmit={handleCustomAdd} className="grid grid-cols-12 gap-2 pt-1">
            <input
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="Adicionar peça ou serviço..."
              className="col-span-7 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
            />
            <input
              type="number"
              min={1}
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder="R$"
              className="col-span-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 font-mono text-xs text-[var(--text-primary)] tabular-nums outline-none focus:border-[var(--accent-primary)]"
            />
            <button
              type="submit"
              className="col-span-2 inline-flex cursor-pointer items-center justify-center rounded-lg bg-[var(--accent-primary)] text-xs font-bold text-[var(--accent-primary-foreground)] hover:opacity-90"
            >
              +
            </button>
          </form>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5 lg:col-span-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Visão pública do cliente
            </span>
            <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
              GS-2026-0142
            </span>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--accent-primary)]">{stage.label}</span>
              <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                Etapa {stageIndex + 1} de 3
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--border)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-300 motion-reduce:transition-none"
                style={{ width: `${stage.progress}%` }}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]" aria-live="polite">
              {stage.publicMessage}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-[var(--text-muted)]">Total estimado da OS</span>
              <span className="font-mono text-2xl font-extrabold text-[var(--text-primary)] tabular-nums">
                {formatBRLFull(total)}
              </span>
            </div>
            <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)] tabular-nums">
              {items.length} item(ns) • Garantia técnica de 90 dias inclusa
            </p>
          </div>
        </div>

        <a
          href={buildWhatsAppUrl(
            `Olá, Samuel! Testei o simulador do Vértice OS (${stage.label}, total ${formatBRLFull(total)}) e quero um sistema de OS assim.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] px-4 text-xs font-semibold text-[var(--accent-primary)] transition-opacity hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Quero um fluxo de OS assim no meu negócio</span>
        </a>
      </div>
    </div>
  );
}

const ROI_SCOPES = [
  { id: "landing", label: "Landing Page Comercial", baseCost: 1400, conversionLift: 28 },
  { id: "sistema", label: "Sistema Sob Medida", baseCost: 3200, conversionLift: 45 },
  { id: "agenda", label: "Agenda + WhatsApp", baseCost: 2200, conversionLift: 36 },
  { id: "estoque", label: "Estoque & Pedidos", baseCost: 2600, conversionLift: 40 },
] as const;

function CommercialRoiLabApp() {
  const [scopeId, setScopeId] = useState<(typeof ROI_SCOPES)[number]["id"]>("sistema");
  const [monthlyVolume, setMonthlyVolume] = useState(120);
  const [manualHoursWeek, setManualHoursWeek] = useState(8);
  const [protocol, setProtocol] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const scope = ROI_SCOPES.find((s) => s.id === scopeId) ?? ROI_SCOPES[0];

  const metrics = useMemo(() => {
    const savedHoursMonth = Math.round(manualHoursWeek * 4 * 0.72);
    const laborSavings = savedHoursMonth * 45;
    const revenueGain = Math.round(monthlyVolume * (scope.conversionLift / 100) * 18);
    const totalMonthlyGain = laborSavings + revenueGain;
    const paybackDays = Math.max(12, Math.round((scope.baseCost / Math.max(1, totalMonthlyGain)) * 30));
    const manualEfficiency = Math.max(22, 100 - Math.min(72, manualHoursWeek * 5));
    const automatedEfficiency = Math.min(96, manualEfficiency + scope.conversionLift);

    return {
      savedHoursMonth,
      totalMonthlyGain,
      paybackDays,
      manualEfficiency,
      automatedEfficiency,
    };
  }, [manualHoursWeek, monthlyVolume, scope]);

  function handleGenerateProtocol() {
    const suffix = String((monthlyVolume * 17 + manualHoursWeek * 31) % 8999 + 1000);
    setProtocol(`GS-2026-${suffix}`);
    setCopied(false);
  }

  async function handleCopyProtocol() {
    if (!protocol) return;
    try {
      await navigator.clipboard.writeText(protocol);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const whatsAppSummaryUrl = buildWhatsAppUrl(
    `Olá, Samuel! Simulei o projeto "${scope.label}" no seu Laboratório (${protocol ?? "sem protocolo"}): volume de ${monthlyVolume}/mês, economia estimada de ${metrics.savedHoursMonth}h/mês e ganho projetado de ${formatBRL(metrics.totalMonthlyGain)}/mês.`
  );

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5 lg:col-span-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-indigo)]">
            1. Tipo de projeto ou escopo
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {ROI_SCOPES.map((item) => {
              const active = item.id === scopeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setScopeId(item.id);
                    setProtocol(null);
                  }}
                  className={`min-h-[40px] cursor-pointer rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    active
                      ? "border-[var(--accent-indigo)] bg-[var(--accent-indigo-soft)] text-[var(--text-primary)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 pt-1">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--text-secondary)]">Volume mensal (leads, OS ou pedidos)</span>
              <span className="font-mono font-bold text-[var(--text-primary)] tabular-nums">
                {monthlyVolume}/mês
              </span>
            </div>
            <input
              type="range"
              aria-label="Volume mensal de atendimentos"
              min={20}
              max={500}
              step={10}
              value={monthlyVolume}
              onChange={(e) => setMonthlyVolume(Number(e.target.value))}
              className="w-full accent-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--text-secondary)]">Horas/semana em planilha ou WhatsApp manual</span>
              <span className="font-mono font-bold text-[var(--text-primary)] tabular-nums">
                {manualHoursWeek}h/sem
              </span>
            </div>
            <input
              type="range"
              aria-label="Horas gastas por semana em controle manual"
              min={2}
              max={25}
              step={1}
              value={manualHoursWeek}
              onChange={(e) => setManualHoursWeek(Number(e.target.value))}
              className="w-full accent-indigo-500"
            />
          </div>
        </div>

        <div className="space-y-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Eficiência operacional estimada
          </p>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[11px] text-[var(--text-secondary)]">
                <span>Antes (Manual)</span>
                <span className="font-mono tabular-nums">{metrics.manualEfficiency}%</span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[var(--border)]">
                <div
                  className="h-full rounded-full bg-amber-500/80 transition-all duration-300 motion-reduce:transition-none"
                  style={{ width: `${metrics.manualEfficiency}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-[var(--text-primary)]">
                <span className="font-semibold">Com GS Group</span>
                <span className="font-mono font-bold text-[var(--accent-primary)] tabular-nums">
                  {metrics.automatedEfficiency}%
                </span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[var(--border)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300 motion-reduce:transition-none"
                  style={{ width: `${metrics.automatedEfficiency}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5 lg:col-span-6">
        <div className="space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
            Projeção de retorno mensal
          </p>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
              <span className="text-[10px] text-[var(--text-muted)]">Tempo livre</span>
              <p className="mt-1 font-mono text-lg font-extrabold text-[var(--text-primary)] tabular-nums">
                {metrics.savedHoursMonth}h/mês
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
              <span className="text-[10px] text-[var(--text-muted)]">Ganho estimado</span>
              <p className="mt-1 font-mono text-lg font-extrabold text-[var(--accent-primary)] tabular-nums">
                {formatBRL(metrics.totalMonthlyGain)}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
              <span className="text-[10px] text-[var(--text-muted)]">Payback</span>
              <p className="mt-1 font-mono text-lg font-extrabold text-[var(--accent-indigo)] tabular-nums">
                ~{metrics.paybackDays} dias
              </p>
            </div>
          </div>

          {protocol ? (
            <div className="rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                    Protocolo gerado
                  </p>
                  <p className="font-mono text-lg font-extrabold text-[var(--text-primary)]">
                    {protocol}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyProtocol()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--text-primary)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                Escopo: <strong className="text-[var(--text-primary)]">{scope.label}</strong> •
                Economia projetada de {metrics.savedHoursMonth}h/mês.
              </p>
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              Ajuste os controles à esquerda para simular o retorno no seu cenário e gere um
              protocolo com o resumo pronto para enviar no WhatsApp.
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={handleGenerateProtocol}
            className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 text-xs font-semibold text-[var(--accent-primary-foreground)] transition-opacity hover:opacity-90"
          >
            <span>{protocol ? "Atualizar protocolo" : "Gerar protocolo e resumo"}</span>
          </button>

          <a
            href={whatsAppSummaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]/60"
          >
            <MessageCircle className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Enviar no WhatsApp</span>
            <ArrowUpRight className="interactive-arrow h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

const LAB_TABS: ReadonlyArray<{
  id: LabTabId;
  label: string;
  caption: string;
  Icon: typeof Gauge;
}> = [
  {
    id: "api",
    label: "API REST • Endpoints",
    caption: "Consultas JSON reais + curl",
    Icon: Terminal,
  },
  {
    id: "odo",
    label: "Odô • Semáforo & km/L",
    caption: "Recálculo por km + Copiloto IA",
    Icon: Gauge,
  },
  {
    id: "vertice",
    label: "Vértice OS • Fluxo & SLA",
    caption: "Status + orçamento técnico",
    Icon: Wrench,
  },
  {
    id: "roi",
    label: "Simulador Comercial & ROI",
    caption: "Economia mensal + protocolo",
    Icon: BarChart3,
  },
];

export function InteractiveLab() {
  const [activeTab, setActiveTab] = useState<LabTabId>("api");

  return (
    <SpotlightCard className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
      <div
        role="tablist"
        aria-label="Módulos interativos do laboratório"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {LAB_TABS.map((tab) => {
          const Icon = tab.Icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                active
                  ? "border-[var(--accent-primary)]/50 bg-[var(--accent-primary-soft)] text-[var(--text-primary)]"
                  : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  active
                    ? "bg-[var(--accent-primary)] text-[var(--accent-primary-foreground)]"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-xs font-bold sm:text-sm">
                  {tab.label}
                </p>
                <p className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                  {tab.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div key={activeTab} className="panel-enter mt-5">
        {activeTab === "api" && <RestApiExplorer />}
        {activeTab === "odo" && <OdoLabApp />}
        {activeTab === "vertice" && <VerticeLabApp />}
        {activeTab === "roi" && <CommercialRoiLabApp />}
      </div>
    </SpotlightCard>
  );
}
