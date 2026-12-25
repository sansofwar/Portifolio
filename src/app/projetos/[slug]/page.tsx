import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Layers,
  MessageCircle,
} from "lucide-react";
import { CommandPaletteLoader } from "@/components/CommandPaletteLoader";
import { Header } from "@/components/Header";
import { ProjectJsonInspector } from "@/components/ProjectJsonInspector";
import { SpotlightCard } from "@/components/SpotlightCard";
import { buildWhatsAppUrl, portfolioConfig } from "@/config/portfolio";
import { getApiProjects } from "@/lib/portfolio-api-data";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

const SLUG_TO_SYSTEM_ID: Record<string, (typeof portfolioConfig.gsGroup.systems)[number]["id"]> = {
  odo: "odo",
  "casa-mare": "casamare",
  "rumo-crm": "rumo",
  "vertice-os": "vertice",
  "aura-agenda": "aura",
  "pulso-estoque": "pulso",
  norteclima: "norteclima",
};

export function generateStaticParams() {
  return getApiProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getApiProjects().find((item) => item.slug === slug);

  if (!project) {
    return { title: "Projeto não encontrado" };
  }

  return {
    title: `${project.name} | Estudo de Caso`,
    description: `${project.subtitle}. ${project.summary}`,
    alternates: {
      canonical: `/projetos/${project.slug}`,
    },
  };
}

export default async function ProjectCasePage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const allProjects = getApiProjects();
  const project = allProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const systemId = SLUG_TO_SYSTEM_ID[project.slug];
  const systemDetails = systemId
    ? portfolioConfig.gsGroup.systems.find((item) => item.id === systemId)
    : null;

  const relatedProjects = allProjects.filter((item) => item.slug !== project.slug).slice(0, 3);

  const whatsappHref =
    systemDetails?.whatsappFallbackUrl ??
    buildWhatsAppUrl(
      `Olá, Samuel! Vi o estudo de caso do ${project.name} no seu portfólio e quero conversar sobre um projeto nesse nível.`
    );

  return (
    <div id="topo" className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <CommandPaletteLoader />
      <Header />

      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#sistemas"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voltar para projetos</span>
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              GET
            </span>
            <span>/projetos/{project.slug}</span>
            <span className="text-[var(--accent-primary)]">200 OK</span>
          </div>
        </div>

        <section className="mt-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[var(--accent-primary)]/35 bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
              {project.origin}
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
              {project.segment}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            {project.name}
          </h1>
          <p className="mt-2 font-display text-lg font-semibold text-[var(--accent-primary)] sm:text-xl">
            {project.subtitle}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--accent-primary-foreground)] transition-opacity hover:opacity-90"
              >
                <span>Abrir sistema</span>
                <ExternalLink className="interactive-arrow h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60"
            >
              <MessageCircle className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Quero um projeto parecido</span>
            </a>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="interactive-arrow h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </section>

        {systemDetails && (
          <section className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {systemDetails.metrics.map((metric) => (
              <SpotlightCard key={metric.label} className="p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {metric.label}
                </p>
                <p className="mt-1.5 font-display text-xl font-extrabold text-[var(--text-primary)]">
                  {metric.value}
                </p>
              </SpotlightCard>
            ))}
          </section>
        )}

        <section className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <SpotlightCard className="p-6 lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
              Entregáveis reais
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
              O que funciona na prática
            </h2>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          <SpotlightCard className="p-6 lg:col-span-5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-indigo)]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Arquitetura e stack</span>
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
              Tecnologias utilizadas
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-5 border-t border-[var(--border)] pt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              Código próprio, responsivo para celular e desktop, pensado para operar sem amarras de
              plataformas engessadas.
            </p>
          </SpotlightCard>
        </section>

        <section className="mt-8">
          <ProjectJsonInspector slug={project.slug} />
        </section>

        <section className="mt-12 border-t border-[var(--border)] pt-10">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Outros projetos do catálogo
            </h2>
            <Link
              href="/api-docs"
              className="font-mono text-xs text-[var(--accent-primary)] hover:underline"
            >
              Explorar API Docs →
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projetos/${item.slug}`}
                className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent-primary)]/60"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {item.segment}
                </p>
                <p className="mt-1.5 font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                  {item.name}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
