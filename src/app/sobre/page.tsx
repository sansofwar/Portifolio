import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Cpu,
  GraduationCap,
  MessageCircle,
  Users,
  Wrench,
} from "lucide-react";
import { BrandEmblem } from "@/components/BrandEmblem";
import { CommandPaletteLoader } from "@/components/CommandPaletteLoader";
import { Header } from "@/components/Header";
import { SpotlightCard } from "@/components/SpotlightCard";
import { portfolioConfig } from "@/config/portfolio";
import { getApiProfile } from "@/lib/portfolio-api-data";

export const metadata: Metadata = {
  title: "Sobre Samuel Vitor & GS Group",
  description:
    "Trajetória real de Samuel Vitor da indústria para a tecnologia, co-fundação da GS Group com Gabriel e Victor, stack técnica e princípios de engenharia.",
  alternates: {
    canonical: "/sobre",
  },
};

const PRINCIPLES = [
  {
    title: "Código próprio sem amarras",
    description:
      "Cada sistema é construído para a rotina real da equipe, sem depender de mensalidades presas a plataformas engessadas.",
  },
  {
    title: "Velocidade no celular primeiro",
    description:
      "Interfaces leves, contraste nítido e alvos de toque confortáveis para quem resolve o trabalho no telefone ou no balcão.",
  },
  {
    title: "Sem promessas infladas",
    description:
      "Escopo claro, prazo realista e produtos navegáveis que provam valor na prática antes de qualquer discurso.",
  },
] as const;

const TEAM_MEMBERS = [
  {
    name: "Samuel Vitor",
    role: "Co-fundador & CEO",
    focus: "Produto, visão comercial, arquitetura front-end e entregas sob medida.",
  },
  {
    name: "Gabriel (Hama Sakis)",
    role: "Engenharia de Software",
    focus: "Desenvolvimento full-stack, qualidade técnica e polimento do jogo autoral Flip OS.",
  },
  {
    name: "Victor",
    role: "Infraestrutura & Operação",
    focus: "Ambiente, estabilidade, redes e sustentação dos sistemas publicados.",
  },
] as const;

export default function SobrePage() {
  const profile = getApiProfile();

  return (
    <div id="topo" className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <CommandPaletteLoader />
      <Header />

      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voltar para início</span>
          </Link>

          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              GET
            </span>
            <span>/sobre</span>
            <span className="text-[var(--accent-primary)]">200 OK</span>
          </span>
        </div>

        <section className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              TRAJETÓRIA &amp; VISÃO
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
              Da disciplina do chão de fábrica aos sistemas sob medida.
            </h1>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              <p>
                Minha base profissional veio da indústria, atuando como mecânico e encanador
                industrial. Essa rotina me ensinou organização de processo, cuidado com prazo e foco
                em resolver problemas reais sem enrolação.
              </p>
              <p>
                Em paralelo à formação em{" "}
                <strong className="font-semibold text-[var(--text-primary)]">
                  {profile.education.course}
                </strong>{" "}
                ({profile.education.institution}), co-fundei a{" "}
                <strong className="font-semibold text-[var(--text-primary)]">GS Group</strong> para
                construir sites rápidos orientados à conversão e sistemas web sob medida para
                negócios reais.
              </p>
              <p>
                Sigo aberto tanto a novos projetos sob medida pela GS Group quanto a oportunidades
                na área de TI onde possa somar com execução prática e mentalidade de produto.
              </p>
            </div>
          </div>

          <SpotlightCard className="p-6 lg:col-span-4">
            <div className="flex flex-col gap-3">
              <BrandEmblem size="lg" priority />
              <div>
                <p className="font-display text-base font-bold text-[var(--text-primary)]">
                  {profile.name}
                </p>
                <p className="font-mono text-xs text-[var(--accent-primary)]">{profile.role}</p>
              </div>
            </div>

            <dl className="mt-5 space-y-3 border-t border-[var(--border)] pt-4 text-xs">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Localização
                </dt>
                <dd className="mt-0.5 font-medium text-[var(--text-primary)]">{profile.location}</dd>
              </div>
              <div>
                <dt className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Formação</span>
                </dt>
                <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                  {profile.education.course} ({profile.education.status})
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Disponibilidade
                </dt>
                <dd className="mt-0.5 text-[var(--text-secondary)]">
                  {profile.availability.label}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-col gap-2">
              <a
                href={portfolioConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 text-xs font-semibold text-[var(--accent-primary-foreground)] transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>
              <Link
                href="/api-docs"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60"
              >
                <span>Ver GET /api/profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </SpotlightCard>
        </section>

        <section className="mt-12 border-t border-[var(--border)] pt-10">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>GS Group</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[var(--text-primary)]">
            Quem constrói junto comigo
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <SpotlightCard key={member.name} className="p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                  {member.role}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[var(--text-primary)]">
                  {member.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {member.focus}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </section>

        <section className="mt-12 border-t border-[var(--border)] pt-10">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-indigo)]">
            <Cpu className="h-4 w-4" aria-hidden="true" />
            <span>Stack &amp; Ferramentas</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[var(--text-primary)]">
            Base técnica usada em produção
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Front-end", items: profile.stack.frontend },
              { label: "Back-end & Dados", items: profile.stack.backend },
              { label: "IA & Automação", items: profile.stack.aiAndAutomation },
              { label: "Fluxo & Deploy", items: profile.stack.tools },
            ].map((group) => (
              <div
                key={group.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <Code2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{group.label}</span>
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 border-t border-[var(--border)] pt-10">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <span>Princípios de engenharia</span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {PRINCIPLES.map((item, idx) => (
              <SpotlightCard key={item.title} className="p-5">
                <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
