import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Github,
  Layers,
  MessageCircle,
  Radio,
  Terminal,
} from "lucide-react";
import { BottleneckSelector } from "@/components/BottleneckSelector";
import { BrandEmblem } from "@/components/BrandEmblem";
import { CommandPaletteLoader } from "@/components/CommandPaletteLoader";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { FlipOsCard } from "@/components/FlipOsCard";
import { Header } from "@/components/Header";
import { HeroShortcutButton } from "@/components/HeroShortcutButton";
import { InteractiveLab } from "@/components/InteractiveLab";
import { NeuralBackground } from "@/components/NeuralBackground";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { portfolioConfig } from "@/config/portfolio";

export default function HomePage() {
  const currentYear = new Date().getFullYear();

  return (
    <div id="topo" className="relative min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <ReadingProgressBar />
      <CommandPaletteLoader />
      <Header />
      <NeuralBackground />

      <main className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <section className="pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-18">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary)]/35 bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-[var(--accent-primary)]">
                <span className="relative flex h-2 w-2">
                  <span className="live-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                </span>
                Disponível para projetos • GS Group
              </span>

              <Link
                href="/api-docs"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
              >
                <span className="font-bold text-emerald-600 dark:text-emerald-400">GET</span>
                <span>/api</span>
                <span className="text-[var(--accent-primary)]">200 OK</span>
              </Link>
            </div>

            <Link
              href="/sobre"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
            >
              <strong className="font-semibold text-[var(--text-primary)]">Samuel Vitor</strong>
              <span className="text-[var(--text-muted)]">/</span>
              <span>Fundador &amp; CEO</span>
              <ArrowUpRight className="interactive-arrow h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            </Link>
          </div>

          <h1 className="mt-6 max-w-5xl font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[46px] xl:text-[50px]">
            Chega de planilha travada e site invisível. Eu transformo sua operação em{" "}
            <span className="bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-indigo)] bg-clip-text text-transparent sm:whitespace-nowrap">
              sistema sob medida
            </span>{" "}
            e sua presença em{" "}
            <span className="text-[var(--accent-primary)]">vendas</span>.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:text-[17px]">
            À frente da{" "}
            <strong className="font-semibold text-[var(--text-primary)]">GS Group</strong>,
            desenho sites rápidos feitos para converter e sistemas web moldados para a rotina real
            da sua equipe.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#especialidade"
              className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <span>Ver como resolvemos na prática</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#sistemas"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)]/60 hover:bg-[var(--surface-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <Layers className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Explorar projetos</span>
            </a>

            <Link
              href="/api-docs"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)]/80 px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
            >
              <Terminal className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>API Docs</span>
            </Link>

            <HeroShortcutButton />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3.5 md:grid-cols-3 lg:mt-10">
            {portfolioConfig.heroProofs.map((proof, idx) => (
              <SpotlightCard key={proof.title} className="p-4 sm:p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                  0{idx + 1} • Fato real
                </p>
                <h2 className="mt-1.5 font-display text-base font-bold tracking-tight text-[var(--text-primary)]">
                  {proof.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {proof.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </section>

        <section
          id="especialidade"
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <ScrollReveal>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              01 / GS GROUP EM AÇÃO
            </p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
              Qual gargalo trava sua operação hoje?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              O improviso custa caro todo dia, mesmo quando passa despercebido. Escolha o cenário
              abaixo e compare o antes e o depois com os serviços da GS Group.
            </p>

            <BottleneckSelector />
          </ScrollReveal>
        </section>

        <section
          id="sistemas"
          className="cv-auto scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <ScrollReveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                    02 / PROJETOS &amp; SISTEMAS
                  </p>
                  <span className="rounded bg-emerald-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    GET /api/projects
                  </span>
                </div>
                <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
                  Produtos reais no ar: navegue pelos 7 projetos prontos para testar.
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                  Do app pessoal Odô com IA multimodal aos sistemas sob medida da GS Group,
                  incluindo hotelaria, mini-CRM, OS, agenda, estoque e landing page comercial.
                </p>
              </div>

              <a
                href={portfolioConfig.gsGroup.siteUrl ?? portfolioConfig.gsGroup.siteFallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--accent-primary)]"
              >
                <span>Conhecer a GS Group</span>
                <ArrowUpRight className="interactive-arrow h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <ProjectsShowcase />
          </ScrollReveal>
        </section>

        <section
          id="laboratorio"
          className="cv-auto scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <ScrollReveal>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-indigo)]">
              03 / LABORATÓRIO INTERATIVO &amp; PROJETOS AUTORAIS
            </p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
              Explore a API REST do portfólio e 3 simuladores no navegador.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              Consulte endpoints REST reais sob demanda com comando curl pronto, ou teste os
              fluxos do Odô, do Vértice OS e do simulador comercial. Logo abaixo, projetos autorais
              e código aberto.
            </p>

            <InteractiveLab />

            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <FlipOsCard />

              <SpotlightCard
                spotlightColor="rgba(99, 102, 241, 0.14)"
                className="flex min-h-[290px] flex-col justify-between p-6"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-indigo)]/40 bg-[var(--accent-indigo-soft)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-indigo)]">
                      <Code2 className="h-3 w-3" aria-hidden="true" />
                      {portfolioConfig.lab.phpApp.badge}
                    </span>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                      {portfolioConfig.lab.phpApp.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {portfolioConfig.lab.phpApp.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                    <ul className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                      {portfolioConfig.lab.phpApp.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href="/projetos/gerenciador-vida-php"
                        className="group inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-indigo)]"
                      >
                        <span>Estudo de caso</span>
                        <ArrowUpRight className="interactive-arrow h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <a
                        href={portfolioConfig.lab.phpApp.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-indigo)] transition-opacity hover:opacity-85"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="interactive-arrow h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-primary)]">
                  <Radio className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Construindo agora</span>
                </div>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  Frentes em execução ativa
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {portfolioConfig.lab.buildingNow.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                        item.accent === "emerald"
                          ? "bg-[var(--accent-primary)]"
                          : "bg-[var(--accent-indigo)]"
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                          {item.label}
                        </span>
                        <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        <section
          id="processo"
          className="cv-auto scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <ScrollReveal>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              04 / COMO FUNCIONA
            </p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
              Da conversa inicial ao sistema no ar em 3 passos diretos.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              {portfolioConfig.processSteps.map((step) => (
                <SpotlightCard key={step.step} className="p-6">
                  <span className="font-mono text-xs font-medium tracking-wider text-[var(--accent-primary)]">
                    PASSO {step.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </ScrollReveal>
        </section>

        <section
          id="contato"
          className="cv-auto scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <ScrollReveal>
            <SpotlightCard className="border-[var(--accent-primary)]/45 bg-[var(--surface-elevated)] p-6 sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                      PRÓXIMO PASSO
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
                      Pronto para tirar seu site ou sistema do papel?
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                      Envie pelo formulário ao lado para receber um protocolo na hora ou chame
                      direto no WhatsApp para conversarmos sem compromisso.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <a
                      href={portfolioConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-lg bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[var(--accent-primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp ({portfolioConfig.contact.whatsappDisplay})</span>
                      <ArrowUpRight className="interactive-arrow h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href={portfolioConfig.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>{portfolioConfig.contact.githubDisplay}</span>
                      <ArrowUpRight className="interactive-arrow h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="border-t border-[var(--border)] pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Prefere e-mail?
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-medium text-[var(--text-primary)]">
                      {portfolioConfig.contact.email}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <CopyEmailButton email={portfolioConfig.contact.email} />
                      <a
                        href={portfolioConfig.contact.mailtoUrl}
                        className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
                      >
                        <span>Abrir e-mail</span>
                        <ArrowUpRight className="interactive-arrow h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <ContactForm />
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </section>
      </main>

      <footer className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 font-mono text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-2.5">
            <BrandEmblem size="sm" decorative />
            <span aria-hidden="true" className="text-[var(--border)]">
              •
            </span>
            <p>
              © {currentYear}{" "}
              <span className="text-[var(--text-primary)]">{portfolioConfig.name}</span>
            </p>
          </div>
          <p>{portfolioConfig.roleShort} • Sistemas sob medida &amp; Sites que vendem</p>
        </div>
      </footer>
    </div>
  );
}
