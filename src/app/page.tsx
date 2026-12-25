import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MessageSquare, Github } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { getMediaAvailability } from "@/lib/media-slots";
import { MediaSlot } from "@/components/MediaSlot";
import { BottleneckSelector } from "@/components/BottleneckSelector";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";

const DELIVERY_PILLARS = [
  {
    label: "Propriedade",
    value: "Código 100% próprio, sem mensalidade presa a plataforma",
  },
  {
    label: "Responsividade",
    value: "Mobile-first calibrado para celular, tablet e desktop",
  },
  {
    label: "Atendimento",
    value: "Contato direto com quem projeta e escreve o código",
  },
  {
    label: "Validação",
    value: "Fluxos testáveis no navegador antes da publicação",
  },
];

export default function HomePage() {
  const media = getMediaAvailability();

  return (
    <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
      <section
        aria-label="Apresentação principal"
        className="pt-5 pb-14 sm:pt-6 lg:min-h-[82svh] lg:pt-8 lg:pb-16"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-12 lg:col-span-8">
            <div className="flex flex-1 flex-col justify-between rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 lg:p-9">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-tech inline-flex items-center gap-2 rounded-[4px] bg-[var(--status-ok-bg)] px-2.5 py-1 text-[12px] font-bold text-[var(--status-ok-text)]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[var(--status-ok-text)]"
                    />
                    Disponível para projetos · GS Group
                  </span>
                  <span className="font-mono-tech text-[12px] uppercase tracking-[0.04em] text-[var(--text-muted)]">
                    Engenharia Web · Sistemas Sob Medida · Next.js &amp; IA
                  </span>
                </div>

                <h1 className="font-display mt-5 text-balance text-[clamp(2.125rem,4.4vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)]">
                  Sistemas sob medida e sites rápidos que tiram sua operação do{" "}
                  <span className="text-[var(--accent)] underline decoration-[var(--accent)] decoration-2 underline-offset-4">
                    improviso
                  </span>
                  .
                </h1>

                <p className="mt-5 max-w-[60ch] text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.6] text-[var(--text-secondary)]">
                  Sou Samuel Vitor, desenvolvedor web e co-fundador da GS Group. Construo
                  aplicações web moldadas à rotina real de cada equipe e páginas leves
                  pensadas para gerar contatos qualificados no WhatsApp.
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#projetos"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-[var(--accent)] px-5 text-[15px] font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)] sm:w-auto"
                >
                  <span>Explorar projetos</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contato"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-[15px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:w-auto"
                >
                  <span>Falar comigo</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[var(--border)] rounded-[4px] border border-[var(--border)] bg-[var(--surface)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {portfolioConfig.heroProofs.map((proof) => (
                <div key={proof.code} className="flex flex-col gap-1.5 p-4 sm:p-5">
                  <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--accent)]">
                    {proof.code} / PROVA REAL
                  </span>
                  <h2 className="font-display text-[17px] font-bold leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
                    {proof.title}
                  </h2>
                  <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {proof.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="flex flex-col overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--surface)] md:col-span-12 lg:col-span-4">
            <div className="flex-1 p-3 sm:p-4">
              <MediaSlot
                slot="samuel-retrato-editorial.png"
                available={media["samuel-retrato-editorial.png"]}
                alt="Retrato editorial de Samuel Vitor, fundador e CEO da GS Group"
                aspectClass="aspect-[3/4] max-h-[440px] w-full lg:max-h-none"
                label="RETRATO 3:4 · SAMUEL VITOR"
                caption="Espaço calibrado para foto editorial em fundo mineral claro."
                className="rounded-[4px]"
                imgClassName="h-full w-full object-cover object-top"
              />
            </div>

            <div className="border-t border-[var(--border)] bg-[var(--surface-elevated)] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                    {portfolioConfig.name}
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    {portfolioConfig.roleShort}
                  </p>
                </div>
                <Link
                  href="/sobre"
                  className="font-mono-tech inline-flex min-h-[44px] items-center rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-[12px] font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Perfil
                </Link>
              </div>

              <div className="mt-3 border-t border-[var(--border)] pt-3">
                <span className="font-mono-tech text-[12px] text-[var(--text-muted)]">
                  Natal, RN · Atendimento em todo o Brasil
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section
        id="especialidade"
        aria-labelledby="titulo-especialidade"
        className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-16"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--accent)]">
              01 / ESPECIALIDADE
            </span>
            <h2
              id="titulo-especialidade"
              className="font-display mt-2 text-balance text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              O que muda quando o gargalo sai da planilha e vira sistema.
            </h2>
            <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Selecione um cenário real abaixo para comparar o improviso diário com um fluxo
              sob medida desenhado para a sua equipe.
            </p>
          </div>

          <div className="lg:col-span-5">
            <MediaSlot
              slot="case-gs-ecossistema-capa.png"
              available={media["case-gs-ecossistema-capa.png"]}
              alt="Estação de engenharia da GS Group em superfície mineral clara"
              aspectClass="aspect-video"
              label="ECOSSISTEMA GS GROUP · 16:9"
              caption="Slot editorial 16:9 para foto da estação de engenharia."
              className="rounded-[4px]"
            />
          </div>
        </div>

        <div className="mt-8">
          <BottleneckSelector />
        </div>
      </section>

      <section
        id="projetos"
        aria-labelledby="titulo-projetos"
        className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-16"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--accent)]">
              02 / PRODUTOS REAIS
            </span>
            <h2
              id="titulo-projetos"
              className="font-display mt-2 text-balance text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              Projetos autorais e sistemas de gestão prontos para testar.
            </h2>
            <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
              No topo, produtos próprios e sites sob medida com identidade exclusiva. Logo abaixo,
              sistemas de gestão prontos para testar e adaptar à rotina de cada empresa.
            </p>
          </div>

          <a
            href={portfolioConfig.gsGroup.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>Conhecer a GS Group</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8">
          <ProjectsShowcase media={media} />
        </div>
      </section>

      <section
        id="sobre"
        aria-labelledby="titulo-sobre"
        className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-16"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--accent)]">
              03 / SOBRE &amp; MÉTODO
            </span>
            <h2
              id="titulo-sobre"
              className="font-display mt-2 text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              Disciplina de chão de fábrica aplicada à engenharia web.
            </h2>
            <p className="mt-4 max-w-[64ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Minha trajetória começou na manutenção e montagem industrial, atuando como
              mecânico e encanador industrial. Na prática, esse ambiente ensina a respeitar
              prazo, método e responsabilidade técnica. Hoje aplico essa mesma base na
              transição para a área de tecnologia, cursando Análise e Desenvolvimento de
              Sistemas (ADS) e construindo software todos os dias.
            </p>
            <p className="mt-3 max-w-[64ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
              À frente da GS Group, trabalho junto aos meus sócios Gabriel (engenharia de
              software e arquitetura) e Victor (infraestrutura, deploy e segurança). Nosso foco
              é objetivo: tirar pequenas empresas de planilhas travadas e fichas de papel com
              sites leves e sistemas sob medida que a equipe realmente usa.
            </p>
            <div className="mt-5">
              <Link
                href="/sobre"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Ler história completa e stack</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 lg:col-span-5">
            <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">
              Padrão de entrega · GS Group
            </span>
            <dl className="mt-4 divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {DELIVERY_PILLARS.map((pillar) => (
                <div key={pillar.label} className="flex flex-col gap-1 py-3">
                  <dt className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.04em] text-[var(--accent)]">
                    {pillar.label}
                  </dt>
                  <dd className="text-[14px] leading-relaxed text-[var(--text-primary)]">
                    {pillar.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div className="mt-8 grid grid-cols-1 divide-y divide-[var(--border)] rounded-[4px] border border-[var(--border)] bg-[var(--surface)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {portfolioConfig.processSteps.map((step, idx) => (
            <div
              key={step.step}
              className={`flex flex-col gap-2 p-5 sm:p-6 ${
                idx >= 2 ? "sm:border-t sm:border-[var(--border)] lg:border-t-0" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-[var(--border)] lg:border-l-0" : ""}`}
            >
              <span className="font-mono-tech text-[12px] font-bold text-[var(--accent)]">
                {step.step}
              </span>
              <h3 className="font-display text-[18px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                {step.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contato"
        aria-labelledby="titulo-contato"
        className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-16"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--accent)]">
                04 / CONTATO DIRETO
              </span>
              <h2
                id="titulo-contato"
                className="font-display mt-2 text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--text-primary)]"
              >
                Pronto para tirar seu site ou sistema do papel?
              </h2>
              <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Envie os detalhes pelo formulário abaixo ou chame direto no WhatsApp. Assim que
                sua mensagem chega, você já pode seguir a conversa por lá.
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-5">
              <a
                href={portfolioConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between gap-3 rounded-[4px] border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span className="flex items-center gap-2.5">
                  <MessageSquare className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>WhatsApp · {portfolioConfig.contact.whatsappDisplay}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[4px] border border-[var(--border)] bg-[var(--bg)] px-4 py-2">
                <a
                  href={portfolioConfig.contact.mailtoUrl}
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-[14px] font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span className="break-all">{portfolioConfig.contact.email}</span>
                </a>
                <CopyEmailButton email={portfolioConfig.contact.email} />
              </div>

              <a
                href={portfolioConfig.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between gap-3 rounded-[4px] border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-[14px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  <span>{portfolioConfig.contact.githubDisplay}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
