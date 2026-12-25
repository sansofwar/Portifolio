"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  portfolioConfig,
  type GsSystemItem,
  type ProjectFilterGroup,
} from "@/config/portfolio";
import type { MediaAvailabilityMap } from "@/lib/media-slots";
import { MediaSlot } from "@/components/MediaSlot";

function isPublicDeployUrl(url: string | null): url is string {
  return Boolean(url && url.startsWith("https://"));
}

function ProjectActionBar({ item, compact = false }: { item: GsSystemItem; compact?: boolean }) {
  const hasPublicUrl = isPublicDeployUrl(item.url);
  const primaryHref = hasPublicUrl ? (item.url as string) : item.whatsappFallbackUrl;
  const primaryLabel = hasPublicUrl ? "Abrir sistema" : "Falar sobre este projeto";

  return (
    <div
      className={`mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4 ${
        compact ? "text-[13px]" : "text-[14px]"
      }`}
    >
      <a
        href={primaryHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[4px] bg-[var(--accent)] px-3.5 font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
      >
        <span>{primaryLabel}</span>
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </a>
      <Link
        href={`/projetos/${item.slug}`}
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        <span>Ver detalhes</span>
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </Link>
    </div>
  );
}

function AuthorialCard({
  item,
  media,
}: {
  item: GsSystemItem;
  media: MediaAvailabilityMap;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]">
      {item.coverSlot && (
        <div className="border-b border-[var(--border)]">
          <MediaSlot
            slot={item.coverSlot}
            available={media[item.coverSlot]}
            alt={item.coverAlt ?? item.name}
            aspectClass="aspect-video"
            label={`${item.code} / ${item.name}`}
            caption="Slot editorial 16:9 pronto para imagem final."
          />
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.05em] text-[var(--text-muted)]">
              {item.code} · {item.segment}
            </span>
            <span className="font-mono-tech rounded-[4px] bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--accent-hover)]">
              {item.badge}
            </span>
          </div>

          <h4 className="font-display mt-3 text-[clamp(1.375rem,2vw,1.75rem)] font-bold leading-tight tracking-[-0.02em] text-[var(--text-primary)]">
            {item.name}
          </h4>
          <p className="mt-1 text-[14px] font-medium text-[var(--accent)]">{item.subtitle}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {item.painHook}
          </p>

          <dl className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {item.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center justify-between gap-3 py-2 text-[13px]"
              >
                <dt className="font-mono-tech text-[var(--text-muted)]">{metric.label}</dt>
                <dd className="font-mono-tech font-bold text-[var(--text-primary)]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mt-4 flex flex-col gap-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {item.deliverables.slice(0, 2).map((deliverable) => (
              <li key={deliverable} className="flex items-start gap-2">
                <span aria-hidden="true" className="font-mono-tech text-[var(--accent)]">
                  +
                </span>
                <span>{deliverable}</span>
              </li>
            ))}
          </ul>
        </div>

        <ProjectActionBar item={item} />
      </div>
    </article>
  );
}

function SampleSystemCard({ item }: { item: GsSystemItem }) {
  return (
    <article className="flex flex-col justify-between rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--border-strong)]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.05em] text-[var(--text-muted)]">
            {item.code} · {item.segment}
          </span>
          <span className="font-mono-tech rounded-[4px] bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] font-bold text-[var(--text-secondary)]">
            {item.badge}
          </span>
        </div>

        <h4 className="font-display mt-3 text-[clamp(1.2rem,1.6vw,1.4rem)] font-bold leading-tight tracking-[-0.02em] text-[var(--text-primary)]">
          {item.name}
        </h4>
        <p className="mt-1 text-[13px] font-medium text-[var(--accent)]">{item.subtitle}</p>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
          {item.painHook}
        </p>

        <dl className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {item.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex items-center justify-between gap-3 py-1.5 text-[12px]"
            >
              <dt className="font-mono-tech text-[var(--text-muted)]">{metric.label}</dt>
              <dd className="font-mono-tech font-bold text-[var(--text-primary)]">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ProjectActionBar item={item} compact />
    </article>
  );
}

export function ProjectsShowcase({ media }: { media: MediaAvailabilityMap }) {
  const [filter, setFilter] = useState<ProjectFilterGroup>("todos");

  const { authorialItems, sampleItems, filterOptions } = useMemo(() => {
    const all: readonly GsSystemItem[] = portfolioConfig.gsGroup.systems;
    const authorial = all.filter((item) => item.filterGroup === "vitrine-autoral");
    const samples = all.filter((item) => item.filterGroup === "sistemas-amostra");

    return {
      authorialItems: authorial,
      sampleItems: samples,
      filterOptions: [
        { id: "todos" as const, label: `Todos (${all.length})` },
        { id: "vitrine-autoral" as const, label: `Projetos Autorais (${authorial.length})` },
        { id: "sistemas-amostra" as const, label: `Sistemas de Gestão (${samples.length})` },
      ],
    };
  }, []);

  const showAuthorial = filter === "todos" || filter === "vitrine-autoral";
  const showSamples = filter === "todos" || filter === "sistemas-amostra";

  return (
    <div className="flex flex-col gap-8">
      <div
        role="tablist"
        aria-label="Filtrar projetos por grupo"
        className="flex flex-wrap gap-2"
      >
        {filterOptions.map((option) => {
          const isActive = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(option.id)}
              className={`inline-flex min-h-[44px] items-center rounded-[4px] border px-4 text-[13px] font-semibold transition-colors ${
                isActive
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                  : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {showAuthorial && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--accent)]">
                PROJETOS AUTORAIS · 04
              </span>
              <h3 className="font-display mt-1 text-[clamp(1.375rem,2.2vw,1.875rem)] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                Produtos próprios e sites sob medida
              </h3>
              <p className="mt-1 max-w-[64ch] text-[14px] leading-relaxed text-[var(--text-secondary)]">
                Projetos criados do zero com identidade visual exclusiva e foco em resultado.
              </p>
            </div>
            <span className="font-mono-tech w-fit rounded-[4px] border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-[12px] font-bold text-[var(--text-secondary)]">
              {String(authorialItems.length).padStart(2, "0")} projetos
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {authorialItems.map((item) => (
              <AuthorialCard key={item.id} item={item} media={media} />
            ))}
          </div>
        </div>
      )}

      {showSamples && (
        <div
          className={`flex flex-col gap-5 ${
            showAuthorial ? "border-t border-[var(--border)] pt-10" : ""
          }`}
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                SISTEMAS DE GESTÃO · 05
              </span>
              <h3 className="font-display mt-1 text-[clamp(1.375rem,2.2vw,1.875rem)] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                Sistemas prontos para adaptar à sua empresa
              </h3>
              <p className="mt-1 max-w-[68ch] text-[14px] leading-relaxed text-[var(--text-secondary)]">
                Demonstrações funcionais para a rotina de negócios: ordens de serviço, agenda,
                estoque, CRM e atendimento comercial.
              </p>
            </div>
            <span className="font-mono-tech w-fit rounded-[4px] border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-[12px] font-bold text-[var(--text-secondary)]">
              {String(sampleItems.length).padStart(2, "0")} sistemas
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {sampleItems.map((item) => (
              <SampleSystemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      {showAuthorial && (
        <div className="flex flex-col gap-4 rounded-[4px] border border-[var(--border)] bg-[var(--surface-elevated)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">
              NOTA DO LABORATÓRIO AUTORAL · {portfolioConfig.lab.flipOs.badge}
            </span>
            <h3 className="font-display mt-1 text-[20px] font-bold text-[var(--text-primary)]">
              {portfolioConfig.lab.flipOs.title}
            </h3>
            <p className="mt-1 max-w-[68ch] text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {portfolioConfig.lab.flipOs.description}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              href={`/projetos/${portfolioConfig.lab.flipOs.slug}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Ver ficha do Flip OS</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
