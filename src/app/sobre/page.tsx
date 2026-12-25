import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { API_PROFILE } from "@/lib/portfolio-api-data";
import { getMediaAvailability } from "@/lib/media-slots";
import { MediaSlot } from "@/components/MediaSlot";

export const metadata: Metadata = {
  title: "Sobre | Samuel Vitor · GS Group",
  description:
    "Trajetória de Samuel Vitor, da manutenção industrial à engenharia web em Next.js, TypeScript, Prisma e IA à frente da GS Group.",
  alternates: {
    canonical: "/sobre",
  },
};

export default function SobrePage() {
  const media = getMediaAvailability();

  return (
    <div className="mx-auto w-full max-w-[1320px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Link
        href="/"
        className="font-mono-tech inline-flex min-h-[44px] items-center gap-2 text-[13px] font-bold text-[var(--text-secondary)] hover:text-[var(--accent)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Voltar ao início</span>
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--accent)]">
            PERFIL EDITORIAL · GS GROUP
          </span>
          <h1 className="font-display mt-2 text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]">
            Disciplina de chão de fábrica aplicada à engenharia web.
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-[var(--text-secondary)]">
            Minha trajetória começou na manutenção e montagem industrial, atuando como mecânico
            e encanador industrial. Na prática, esse ambiente ensina a respeitar prazo, método e
            responsabilidade técnica. Hoje aplico essa mesma base na transição para a área de
            tecnologia, cursando Análise e Desenvolvimento de Sistemas (ADS) e construindo
            software todos os dias.
          </p>
          <p className="mt-4 text-[16px] leading-relaxed text-[var(--text-secondary)]">
            À frente da GS Group, trabalho junto aos meus sócios Gabriel (engenharia de software
            e arquitetura) e Victor (infraestrutura, deploy e segurança). Nosso foco é objetivo:
            tirar pequenas empresas de planilhas travadas e fichas de papel com sites leves e
            sistemas sob medida que a equipe realmente usa.
          </p>

          <div className="mt-8 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">
              Stack de engenharia
            </span>
            <dl className="mt-4 divide-y divide-[var(--border)] border-t border-[var(--border)] text-[14px]">
              <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                <dt className="font-mono-tech font-bold text-[var(--text-muted)]">Front-end</dt>
                <dd className="text-[var(--text-primary)]">
                  {API_PROFILE.stack.frontend.join(" · ")}
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                <dt className="font-mono-tech font-bold text-[var(--text-muted)]">Back-end</dt>
                <dd className="text-[var(--text-primary)]">
                  {API_PROFILE.stack.backend.join(" · ")}
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                <dt className="font-mono-tech font-bold text-[var(--text-muted)]">
                  IA &amp; Automação
                </dt>
                <dd className="text-[var(--text-primary)]">
                  {API_PROFILE.stack.aiAndAutomation.join(" · ")}
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                <dt className="font-mono-tech font-bold text-[var(--text-muted)]">Formação</dt>
                <dd className="text-[var(--text-primary)]">
                  {API_PROFILE.education.course} ({API_PROFILE.education.institution})
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-4">
            <MediaSlot
              slot="samuel-retrato-editorial.png"
              available={media["samuel-retrato-editorial.png"]}
              alt="Retrato editorial de Samuel Vitor"
              aspectClass="aspect-[3/4]"
              label="RETRATO 3:4 · SAMUEL VITOR"
              caption="Slot pronto para foto editorial em fundo mineral claro."
              className="rounded-[4px]"
            />
          </div>

          <div className="overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-4">
            <MediaSlot
              slot="case-gs-ecossistema-capa.png"
              available={media["case-gs-ecossistema-capa.png"]}
              alt="Estação de engenharia da GS Group"
              aspectClass="aspect-video"
              label="ECOSSISTEMA GS GROUP · 16:9"
              caption="Ambiente de engenharia editorial da GS Group."
              className="rounded-[4px]"
            />
          </div>

          <div className="flex items-center gap-4 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="w-[104px] shrink-0 overflow-hidden rounded-[4px]">
              <MediaSlot
                slot="guaxinim-emblema-editorial.png"
                available={media["guaxinim-emblema-editorial.png"]}
                alt="Selo editorial do guaxinim, assinatura de Samuel Vitor"
                aspectClass="aspect-square"
                label="SELO"
                compact
                variant="stamp"
                imgClassName="h-full w-full object-contain p-2"
              />
            </div>
            <div>
              <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--accent)]">
                Nota de bastidor
              </span>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                Curiosidade noturna, café passado e código sem atalho. Se você notar um guaxinim
                discreto por aqui, é a assinatura silenciosa de quem prefere resolver cada projeto
                no detalhe.
              </p>
              <a
                href={portfolioConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] bg-[var(--accent)] px-4 text-[13px] font-semibold text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)]"
              >
                <span>Conversar no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
