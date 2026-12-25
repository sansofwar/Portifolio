import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { API_PROJECTS, API_PROJECTS_BY_SLUG } from "@/lib/portfolio-api-data";
import { getMediaAvailability } from "@/lib/media-slots";
import { MediaSlot } from "@/components/MediaSlot";

export function generateStaticParams() {
  return API_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = API_PROJECTS_BY_SLUG.get(slug);
  if (!project) {
    return { title: "Projeto não encontrado | Samuel Vitor" };
  }
  return {
    title: `${project.name} | Samuel Vitor · GS Group`,
    description: project.summary,
    alternates: { canonical: `/projetos/${project.slug}` },
  };
}

export default async function ProjetoDetalhePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = API_PROJECTS_BY_SLUG.get(slug);
  if (!project) {
    notFound();
  }

  const systemItem = portfolioConfig.gsGroup.systems.find((item) => item.slug === slug);
  const media = getMediaAvailability();
  const hasPublicUrl = Boolean(project.url && project.url.startsWith("https://"));
  const primaryHref = hasPublicUrl
    ? (project.url as string)
    : (systemItem?.whatsappFallbackUrl ?? portfolioConfig.contact.whatsappUrl);
  const primaryLabel = hasPublicUrl ? "Abrir sistema no navegador" : "Falar sobre este projeto";

  return (
    <div className="mx-auto w-full max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px]">
        <Link
          href="/#projetos"
          className="font-mono-tech inline-flex min-h-[44px] items-center gap-1.5 font-bold text-[var(--text-secondary)] hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Projetos</span>
        </Link>
        <span className="font-mono-tech text-[var(--text-muted)]">/</span>
        <span className="font-mono-tech font-bold text-[var(--text-primary)]">
          {project.name}
        </span>
      </nav>

      <header className="mt-6 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono-tech rounded-[4px] bg-[var(--accent-soft)] px-2.5 py-1 text-[12px] font-bold text-[var(--accent-hover)]">
            {project.origin}
          </span>
          <span className="font-mono-tech text-[12px] uppercase tracking-[0.05em] text-[var(--text-muted)]">
            {project.segment}
          </span>
        </div>

        <h1 className="font-display mt-3 text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]">
          {project.name}
        </h1>
        <p className="mt-2 text-[17px] font-medium text-[var(--accent)]">{project.subtitle}</p>
        <p className="mt-4 max-w-[66ch] text-[16px] leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] bg-[var(--accent)] px-5 text-[14px] font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            <span>{primaryLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            href="/#contato"
            className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Solicitar algo semelhante
          </Link>
        </div>
      </header>

      {systemItem?.coverSlot && (
        <div className="mt-6 overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-3 sm:p-4">
          <MediaSlot
            slot={systemItem.coverSlot}
            available={media[systemItem.coverSlot]}
            alt={systemItem.coverAlt ?? project.name}
            aspectClass="aspect-video"
            label={`${systemItem.code} / ${project.name}`}
            caption="Capa editorial 16:9 pronta para imagem final."
            className="rounded-[4px]"
          />
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
        <section className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-6 md:col-span-7">
          <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
            Entregáveis e recursos reais
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 border-t border-[var(--border)] pt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] first:border-t-0 first:pt-0"
              >
                <span aria-hidden="true" className="font-mono-tech font-bold text-[var(--accent)]">
                  +
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <aside className="flex flex-col gap-5 md:col-span-5">
          {systemItem && (
            <div className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                Ficha técnica
              </h2>
              <dl className="mt-3 divide-y divide-[var(--border)] border-t border-[var(--border)]">
                {systemItem.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between gap-3 py-2.5 text-[14px]"
                  >
                    <dt className="font-mono-tech text-[var(--text-muted)]">{metric.label}</dt>
                    <dd className="font-mono-tech font-bold text-[var(--text-primary)]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">
              Stack aplicada
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-[4px] border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[12px] font-bold text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
