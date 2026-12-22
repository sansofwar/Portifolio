import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Github,
  Layers,
  MessageCircle,
  Radio,
} from "lucide-react";
import { BottleneckSelector } from "@/components/BottleneckSelector";
import { CommandPalette } from "@/components/CommandPalette";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { FlipOsCard } from "@/components/FlipOsCard";
import { Header } from "@/components/Header";
import { HeroShortcutButton } from "@/components/HeroShortcutButton";
import { InteractiveLab } from "@/components/InteractiveLab";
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
      <CommandPalette />
      <Header />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden"
      >
        <div className="hero-grid-bg absolute inset-0 opacity-45" />
        <div
          className="absolute -top-28 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.16) 0%, rgba(99,102,241,0.10) 48%, transparent 72%)",
          }}
        />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <section className="pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-18">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary)]/35 bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-[var(--accent-primary)]">
                <span className="relative flex h-2 w-2">
                  <span className="live-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                </span>
                Aberto para novos projetos • GS Group
              </span>

              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Sistemas Web Sob Medida &amp; Sites de Alta Conversão
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <div
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] font-display text-sm font-extrabold tracking-tight text-[var(--text-primary)]"
              >
                {portfolioConfig.monogram}
              </div>
              <p className="font-mono text-xs text-[var(--text-secondary)]">
                <strong className="font-semibold text-[var(--text-primary)]">Samuel Vitor</strong>,
                Fundador &amp; CEO da GS Group
              </p>
            </div>
          </div>

          <h1 className="mt-6 max-w-5xl font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[46px] xl:text-[50px]">
            Chega de planilha travada e site invisível. Eu transformo sua operação em{" "}
            <span className="bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-indigo)] bg-clip-text text-transparent">
              sistema sob medida
            </span>{" "}
            e sua presença em{" "}
            <span className="text-[var(--accent-primary)]">vendas</span>.
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:text-[17px]">
            À frente da{" "}
            <strong className="font-semibold text-[var(--text-primary)]">GS Group</strong>,
            desenho sites rápidos feitos para converter e sistemas web moldados exatamente para a
            rotina real da sua equipe, sem mensalidade presa a ferramentas engessadas.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#especialidade"
              className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[#06130D] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <span>Ver como resolvemos na prática</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#sistemas"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)]/60 hover:bg-[var(--surface-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <Layers className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Explorar sistemas ao vivo</span>
            </a>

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
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <ScrollReveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                  02 / PROJETOS &amp; VITRINE SAAS
                </p>
                <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
                  Produtos reais no ar: navegue pelas 5 aplicações ao vivo.
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                  Do app pessoal Odô com IA multimodal aos sistemas sob medida da GS Group. Cada
                  demo roda com banco de dados real e pode ser testada em 1 clique.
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
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <ScrollReveal>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-indigo)]">
              03 / LABORATÓRIO INTERATIVO &amp; PROJETOS AUTORAIS
            </p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
              Experimente 3 fluxos reais agora, direto no navegador.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              Teste o recálculo de revisões do Odô, a bancada do Vértice OS e o simulador comercial
              de ROI sem sair da página. Logo abaixo, projetos autorais e código aberto.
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

                    <a
                      href={portfolioConfig.lab.phpApp.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-indigo)] transition-opacity hover:opacity-85"
                    >
                      <span>Ver repositório no GitHub</span>
                      <ArrowUpRight className="interactive-arrow h-4 w-4" aria-hidden="true" />
                    </a>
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
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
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
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <ScrollReveal>
            <SpotlightCard className="border-[var(--accent-primary)]/45 bg-[var(--surface-elevated)] p-7 sm:p-11">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                  PRÓXIMO PASSO
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
                  Pronto para tirar seu site ou sistema do papel?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                  Me conte em 2 linhas o que você precisa. Respondo direto no WhatsApp para
                  entendermos seu cenário sem compromisso.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={portfolioConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-lg bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-[#06130D] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chamar no WhatsApp ({portfolioConfig.contact.whatsappDisplay})</span>
                  <ArrowUpRight className="interactive-arrow h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={portfolioConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{portfolioConfig.contact.githubDisplay}</span>
                  <ArrowUpRight className="interactive-arrow h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Prefere e-mail?
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-medium text-[var(--text-primary)]">
                    {portfolioConfig.contact.email}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <CopyEmailButton email={portfolioConfig.contact.email} />
                  <a
                    href={portfolioConfig.contact.mailtoUrl}
                    className="group inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
                  >
                    <span>Enviar</span>
                    <ArrowUpRight className="interactive-arrow h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </section>
      </main>

      <footer className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 font-mono text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            Monograma <span className="text-[var(--text-primary)]">{portfolioConfig.monogram}</span>{" "}
            • © {currentYear} {portfolioConfig.name}
          </p>
          <p>{portfolioConfig.roleShort} • Sistemas sob medida &amp; Sites que vendem</p>
        </div>
      </footer>
    </div>
  );
}
