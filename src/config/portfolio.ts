export interface ProofItem {
  title: string;
  description: string;
}

export interface BottleneckItem {
  id: string;
  tabLabel: string;
  shortTag: string;
  beforeTitle: string;
  beforePoints: string[];
  afterTitle: string;
  afterPoints: string[];
  solutionName: string;
  solutionSummary: string;
  whatsappUrl: string;
  ctaLabel: string;
}

export interface GsSystemMetric {
  label: string;
  value: string;
}

export interface GsSystemItem {
  id: "odo" | "vertice" | "aura" | "pulso" | "norteclima";
  code: string;
  badge: string;
  name: string;
  subtitle: string;
  segment: string;
  painHook: string;
  metrics: GsSystemMetric[];
  deliverables: string[];
  url: string;
  whatsappFallbackUrl: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

function readOptionalUrl(raw?: string): string | null {
  const value = raw?.trim();
  if (!value) return null;
  try {
    const parsed = new URL(value);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString().replace(/\/$/, "");
    }
    return null;
  } catch {
    return null;
  }
}

function resolveSiteUrl(): string {
  return readOptionalUrl(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://samuel-vitor-portfolio.vercel.app";
}

const WHATSAPP_NUMBER = "5584992038075";
const DEFAULT_WHATSAPP_MESSAGE =
  "Olá, Samuel! Vi seu portfólio e quero conversar sobre um site ou sistema sob medida.";

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const portfolioConfig = {
  siteUrl: resolveSiteUrl(),
  name: "Samuel Vitor",
  monogram: "SV",
  company: "GS Group",
  roleShort: "Fundador & CEO da GS Group",
  seo: {
    title: "Samuel Vitor | Sistemas Sob Medida e Sites que Vendem",
    description:
      "Portfólio oficial de Samuel Vitor, Fundador & CEO da GS Group. Sistemas web sob medida, sites de alta conversão no WhatsApp, projetos autorais e Flip OS.",
  },
  contact: {
    whatsappDisplay: "(84) 99203-8075",
    whatsappUrl: buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE),
    email: "samuekvitor@gmail.com",
    mailtoUrl: "mailto:samuekvitor@gmail.com",
    githubDisplay: "github.com/sansofwar",
    githubUrl: "https://github.com/sansofwar",
  },
  navLinks: [
    { label: "Especialidade", href: "#especialidade" },
    { label: "Projetos", href: "#sistemas" },
    { label: "Laboratório", href: "#laboratorio" },
    { label: "Processo", href: "#processo" },
    { label: "Contato", href: "#contato" },
  ],
  heroProofs: [
    {
      title: "5 apps e sistemas ao vivo",
      description: "Odô com IA, Vértice OS, Aura Agenda, Pulso Estoque e NorteClima prontos para testar.",
    },
    {
      title: "100% sob medida e código próprio",
      description: "Sem mensalidade presa a ferramentas engessadas.",
    },
    {
      title: "Foco em velocidade e conversão",
      description: "Páginas leves no celular e fluxos pensados para gerar contatos no WhatsApp.",
    },
  ] satisfies ProofItem[],
  bottlenecks: [
    {
      id: "planilhas",
      tabLabel: "Planilhas e controle manual",
      shortTag: "OPERAÇÃO & OS",
      beforeTitle: "Operação no improviso",
      beforePoints: [
        "Planilhas quebradas, fichas de papel e retrabalho diário no balcão",
        "Clientes perguntando o tempo todo no WhatsApp se o serviço ficou pronto",
        "Histórico espalhado sem padrão para a equipe acompanhar",
      ],
      afterTitle: "Com a GS Group",
      afterPoints: [
        "Sistema web sob medida no ar com abertura rápida e status em tempo real",
        "Consulta pública pelo código da OS e comprovante imprimível",
        "Interface limpa desenhada exatamente para a rotina da sua equipe",
      ],
      solutionName: "Sistemas Web Sob Medida • Base Vértice OS",
      solutionSummary:
        "Adaptamos o fluxo do Vértice OS ou desenhamos um painel sob medida para eliminar planilhas em poucas semanas.",
      whatsappUrl: buildWhatsAppUrl(
        "Olá, Samuel! Quero trocar planilhas e controles manuais por um sistema sob medida da GS Group."
      ),
      ctaLabel: "Resolver controle manual no WhatsApp",
    },
    {
      id: "site",
      tabLabel: "Site antigo ou sem clientes",
      shortTag: "PRESENÇA & CONVERSÃO",
      beforeTitle: "Site invisível ou genérico",
      beforePoints: [
        "Página lenta no celular que faz o cliente fechar antes de ler",
        "Visual amador que não transmite a qualidade real do seu serviço",
        "Visitante entra, não entende o diferencial e sai sem chamar no WhatsApp",
      ],
      afterTitle: "Com a GS Group",
      afterPoints: [
        "Site rápido, responsivo e com narrativa clara orientada à conversão",
        "Botões estratégicos de WhatsApp com mensagem pronta em cada seção",
        "Estrutura leve e otimizada para aparecer bem no Google e gerar confiança",
      ],
      solutionName: "Sites Institucionais & Landing Pages de Alta Conversão",
      solutionSummary:
        "Construímos sua presença digital do zero com foco em clareza, velocidade no celular e contatos reais no WhatsApp.",
      whatsappUrl: buildWhatsAppUrl(
        "Olá, Samuel! Quero um site moderno e rápido da GS Group focado em gerar mais contatos no WhatsApp."
      ),
      ctaLabel: "Quero um site que converte",
    },
    {
      id: "agenda",
      tabLabel: "Agenda confusa e faltas",
      shortTag: "ATENDIMENTO & AGENDA",
      beforeTitle: "Vai-e-volta infinito no WhatsApp",
      beforePoints: [
        "Horas perdidas respondendo quais horários ainda estão livres",
        "Choque de agendamentos entre profissionais ou cadernos rasurados",
        "Clientes esquecendo o horário marcado e deixando janelas vazias",
      ],
      afterTitle: "Com a GS Group",
      afterPoints: [
        "Agendamento online em 4 passos por serviço, profissional e horário livre",
        "Código de confirmação (AG-YYYY-NNNN) + lembrete pronto para WhatsApp",
        "Painel diário da recepção em tempo real com zero choque de agenda",
      ],
      solutionName: "Agendamento Inteligente • Base Aura Agenda",
      solutionSummary:
        "Entregamos o Aura Agenda personalizado com sua marca, seus serviços e sua equipe para organizar o dia a dia.",
      whatsappUrl: buildWhatsAppUrl(
        "Olá, Samuel! Quero organizar minha agenda e reduzir faltas com o sistema Aura Agenda da GS Group."
      ),
      ctaLabel: "Organizar minha agenda com a GS Group",
    },
    {
      id: "estoque",
      tabLabel: "Estoque furado e pedidos perdidos",
      shortTag: "ESTOQUE & PEDIDOS",
      beforeTitle: "Saldo no escuro e venda perdida",
      beforePoints: [
        "Vender item que já acabou no depósito por falta de baixa automática",
        "Descobrir que o produto mais vendido zerou só na hora do pedido",
        "Pedidos misturados entre balcão, WhatsApp e entrega sem rastreio",
      ],
      afterTitle: "Com a GS Group",
      afterPoints: [
        "Saldo real atualizado com baixa automática a cada pedido lançado",
        "Alertas visuais de estoque mínimo com pedido de reposição no WhatsApp",
        "Histórico auditável de movimentações e exportação rápida em CSV",
      ],
      solutionName: "Controle Operacional • Base Pulso Estoque",
      solutionSummary:
        "Implantamos o Pulso Estoque adaptado ao seu catálogo e canais de venda para você enxergar cada unidade em tempo real.",
      whatsappUrl: buildWhatsAppUrl(
        "Olá, Samuel! Quero controlar meu estoque e pedidos em tempo real com o Pulso Estoque da GS Group."
      ),
      ctaLabel: "Controlar meu estoque no WhatsApp",
    },
  ] satisfies BottleneckItem[],
  gsGroup: {
    siteUrl: readOptionalUrl(process.env.NEXT_PUBLIC_GS_SITE_URL) ?? "https://gs-group-web.vercel.app",
    siteFallbackUrl: buildWhatsAppUrl(
      "Olá, Samuel! Quero conhecer melhor os serviços e demos da GS Group."
    ),
    systems: [
      {
        id: "odo",
        code: "01",
        badge: "Carro-chefe • PWA iOS + Android",
        name: "Odô",
        subtitle: "Copiloto Automotivo com IA Multimodal",
        segment: "Automotivo & IA Gemini",
        painHook:
          "Controle de revisões em semáforo, abastecimento real em km/L e copiloto Gemini que lê notas fiscais, luzes do painel e hodômetro por foto.",
        metrics: [
          { label: "Catálogo + FIPE", value: "53+ / 109" },
          { label: "Visão IA", value: "Gemini" },
          { label: "Revenda", value: "PDF" },
        ],
        deliverables: [
          "IA Gemini multimodal: leitura de hodômetro por foto, OCR de notas fiscais e luzes do painel",
          "53+ carros populares com ficha pronta + 109 marcas reais da Tabela FIPE",
          "Termômetro de Preço Justo em orçamentos de oficina + Passaporte de Revenda em PDF",
        ],
        url: readOptionalUrl(process.env.NEXT_PUBLIC_ODO_DEMO_URL) ?? "http://localhost:3006",
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi o app Odô com IA no seu portfólio e quero conversar sobre um projeto nesse nível."
        ),
      },
      {
        id: "vertice",
        code: "02",
        badge: "Demo interativa ao vivo",
        name: "Vértice OS",
        subtitle: "Gestão de Ordens de Serviço & Bancada",
        segment: "Assistências Técnicas & Oficinas",
        painHook:
          'Chega de ficha de papel perdida e dezenas de mensagens perguntando "já ficou pronto?".',
        metrics: [
          { label: "Etapas", value: "3 estágios" },
          { label: "Cliente", value: "Consulta OS" },
          { label: "Saída", value: "Recibo A4" },
        ],
        deliverables: [
          "Abertura rápida de OS com histórico completo e orçamento técnico",
          "Linha visual de progresso em 3 etapas + comprovante imprimível A4",
          "Consulta pública pelo código da OS com botão direto para WhatsApp",
        ],
        url: readOptionalUrl(process.env.NEXT_PUBLIC_VERTICE_OS_URL) ?? "https://vertice-os-gs.vercel.app",
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi o Vértice OS no seu portfólio e quero um sistema assim para meu negócio."
        ),
      },
      {
        id: "aura",
        code: "03",
        badge: "Demo interativa ao vivo",
        name: "Aura Agenda",
        subtitle: "Agendamento Online & Painel da Recepção",
        segment: "Clínicas, Estéticas & Salões",
        painHook:
          "Acabe com o vai-e-volta infinito no WhatsApp para marcar horário e reduza faltas de última hora.",
        metrics: [
          { label: "Fluxo", value: "4 passos" },
          { label: "Agenda", value: "Zero choque" },
          { label: "Lembrete", value: "WhatsApp" },
        ],
        deliverables: [
          "Agendamento online em 4 passos com resumo fixo no mobile",
          "Código de confirmação (AG-YYYY-NNNN) + lembrete pronto para WhatsApp",
          "Painel diário da recepção com status em tempo real por profissional",
        ],
        url: readOptionalUrl(process.env.NEXT_PUBLIC_AURA_AGENDA_URL) ?? "https://aura-agenda-gs.vercel.app",
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi o Aura Agenda no seu portfólio e quero um sistema assim para meu negócio."
        ),
      },
      {
        id: "pulso",
        code: "04",
        badge: "Demo interativa ao vivo",
        name: "Pulso Estoque",
        subtitle: "Controle de Estoque, Pedidos & Reposição",
        segment: "Comércios, Distribuidoras & Lojas",
        painHook:
          "Troque planilhas propensas a erro por saldo real na ponta dos dedos e alerta antes de faltar mercadoria.",
        metrics: [
          { label: "Pedidos", value: "Baixa auto" },
          { label: "Alertas", value: "Mínimo" },
          { label: "Relatório", value: "CSV" },
        ],
        deliverables: [
          "Controle de entradas, saídas e baixa automática ao lançar pedidos",
          "Alertas âmbar de estoque mínimo com pedido de reposição em 1 clique",
          "Histórico auditável de movimentações e exportação rápida em CSV",
        ],
        url: readOptionalUrl(process.env.NEXT_PUBLIC_PULSO_ESTOQUE_URL) ?? "https://pulso-estoque-gs.vercel.app",
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi o Pulso Estoque no seu portfólio e quero um sistema assim para meu negócio."
        ),
      },
      {
        id: "norteclima",
        code: "05",
        badge: "Demo interativa ao vivo",
        name: "NorteClima",
        subtitle: "Landing Page Comercial & Simulador ORC",
        segment: "Climatização, Elétrica & Serviços Locais",
        painHook:
          "Transforme visitantes do Google e Instagram em pedidos qualificados no WhatsApp com faixa estimada na hora.",
        metrics: [
          { label: "Estimativa", value: "Tempo real" },
          { label: "Registro", value: "ORC-YYYY" },
          { label: "Layout", value: "Bento Grid" },
        ],
        deliverables: [
          "Bento Grid de serviços que já pré-seleciona o simulador ao clicar",
          "Simulador de orçamento instantâneo com protocolo copiável ORC-YYYY-NNNN",
          "Envio organizado no WhatsApp com serviço, porte, urgência e bairro",
        ],
        url: readOptionalUrl(process.env.NEXT_PUBLIC_LANDING_DEMO_URL) ?? "https://norteclima-gs.vercel.app",
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi a landing page NorteClima no seu portfólio e quero uma página de conversão assim."
        ),
      },
    ] satisfies GsSystemItem[],
  },
  lab: {
    flipOs: {
      badge: "Game • Criação & Parceria",
      title: "Flip OS",
      description:
        "Jogo autoral criado por Samuel Vitor em parceria com Gabriel (Hama Sakis), responsável pelo polimento do jogo. Um laboratório de jogabilidade, identidade própria e atenção obsessiva aos detalhes de experiência.",
      backstageTitle: "Bastidores do Flip OS",
      backstagePoints: [
        "Criação original e direção de conceito por Samuel Vitor",
        "Polimento de experiência, acabamento e feel por Gabriel (Hama Sakis)",
        "Foco em ritmo de jogo, identidade visual própria e micro-detalhes que prendem o jogador",
      ],
      tags: ["Game", "Criação Autoral", "Polimento: Gabriel (Hama Sakis)"],
    },
    phpApp: {
      badge: "Projeto Autoral • PHP • Open Source",
      title: "App de Gerenciamento de Vida & Anotações",
      description:
        "Aplicação prática construída em PHP para centralizar rotina, tarefas e anotações pessoais em uma interface direta e sem distrações.",
      tags: ["PHP", "Produtividade", "Código Aberto"],
      repoUrl: "https://github.com/sansofwar/GS-Group",
    },
    buildingNow: [
      {
        label: "GS Group",
        status: "Ativo",
        detail: "Evoluindo sistemas sob medida (Vértice OS, Aura Agenda, Pulso Estoque) e sites de alta conversão.",
        accent: "emerald" as const,
      },
      {
        label: "Flip OS",
        status: "Em polimento",
        detail: "Refinando jogabilidade e detalhes em parceria com Gabriel (Hama Sakis).",
        accent: "indigo" as const,
      },
    ],
  },
  processSteps: [
    {
      step: "01",
      title: "Conversa rápida",
      description:
        "Em 10 minutos no WhatsApp entendemos sua rotina, o gargalo principal e o que traz retorno mais rápido.",
    },
    {
      step: "02",
      title: "Protótipo & Estrutura",
      description:
        "Fechamos escopo claro, prazo realista e você acompanha a versão navegável no celular antes de publicar.",
    },
    {
      step: "03",
      title: "No ar pronto para usar",
      description:
        "Publicamos seu site ou sistema funcionando, orientamos sua equipe e seguimos próximos no pós-entrega.",
    },
  ] satisfies ProcessStep[],
} as const;
