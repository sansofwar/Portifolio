import type { MediaSlotId } from "@/lib/media-slots";

export interface ProofItem {
  code: string;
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

export type ProjectFilterGroup = "todos" | "vitrine-autoral" | "sistemas-amostra";

export interface GsSystemItem {
  id:
    | "odo"
    | "vao"
    | "casamare"
    | "casabaoshan"
    | "vertice"
    | "aura"
    | "pulso"
    | "rumo"
    | "norteclima";
  slug: string;
  code: string;
  badge: string;
  name: string;
  subtitle: string;
  segment: string;
  filterGroup: Exclude<ProjectFilterGroup, "todos">;
  featured?: boolean;
  coverSlot?: MediaSlotId;
  coverAlt?: string;
  painHook: string;
  metrics: GsSystemMetric[];
  deliverables: string[];
  tags: string[];
  url: string | null;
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
  return (
    readOptionalUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
    "https://samuel-vitor-portfolio.vercel.app"
  );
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
    title: "Samuel Vitor | Engenharia Web, Sistemas Sob Medida & GS Group",
    description:
      "Portfólio de Samuel Vitor (GS Group): projetos autorais e sistemas de gestão em Next.js, TypeScript, Prisma e IA prontos para testar e adaptar.",
  },
  contact: {
    whatsappDisplay: "(84) 99203-8075",
    whatsappUrl: buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE),
    email: "samuekvitor@gmail.com",
    mailtoUrl: "mailto:samuekvitor@gmail.com",
    githubDisplay: "github.com/sansofwar",
    githubUrl: "https://github.com/sansofwar",
    linkedinDisplay: "linkedin.com/in/samuelvitor-gsgroup",
    linkedinUrl: "https://www.linkedin.com/in/samuelvitor-gsgroup/",
  },
  navLinks: [
    { label: "Especialidade", href: "/#especialidade", desktopOnly: true },
    { label: "Projetos", href: "/#projetos", desktopOnly: false },
    { label: "Sobre", href: "/sobre", desktopOnly: false },
    { label: "Contato", href: "/#contato", desktopOnly: false },
  ],
  heroProofs: [
    {
      code: "01",
      title: "9 projetos reais em vitrine",
      description:
        "Quatro projetos autorais (Odô, VÃO, Casa Maré e Casa Baoshan) e cinco sistemas de gestão da GS Group prontos para adaptar.",
    },
    {
      code: "02",
      title: "100% sob medida e código próprio",
      description:
        "Estrutura em Next.js, TypeScript e Prisma desenhada para a sua rotina, sem depender de mensalidade presa a plataformas engessadas.",
    },
    {
      code: "03",
      title: "Foco em velocidade e conversão",
      description:
        "Interfaces leves no celular e fluxos objetivos pensados para transformar visitas em conversas reais no WhatsApp.",
    },
  ] satisfies ProofItem[],
  bottlenecks: [
    {
      id: "planilhas",
      tabLabel: "Planilhas e OS",
      shortTag: "OPERAÇÃO & BANCADA",
      beforeTitle: "Operação no improviso",
      beforePoints: [
        "Planilhas quebradas, fichas de papel e retrabalho diário no balcão",
        "Clientes perguntando o tempo todo no WhatsApp se o serviço ficou pronto",
        "Histórico espalhado sem padrão para a equipe acompanhar",
      ],
      afterTitle: "Fluxo sob medida",
      afterPoints: [
        "Sistema web no ar com abertura rápida e status atualizado na tela",
        "Consulta pública pelo código da OS e comprovante técnico imprimível em A4",
        "Interface limpa desenhada exatamente para a rotina da sua equipe",
      ],
      solutionName: "Sistemas Web Sob Medida · Base Vértice OS",
      solutionSummary:
        "Adaptamos o fluxo do Vértice OS ou desenhamos um painel sob medida para eliminar planilhas em poucas semanas.",
      whatsappUrl: buildWhatsAppUrl(
        "Olá, Samuel! Quero trocar planilhas e controles manuais por um sistema sob medida da GS Group."
      ),
      ctaLabel: "Resolver controle manual no WhatsApp",
    },
    {
      id: "site",
      tabLabel: "Site invisível",
      shortTag: "PRESENÇA & CONVERSÃO",
      beforeTitle: "Site genérico ou lento",
      beforePoints: [
        "Página pesada no celular que faz o cliente fechar antes de ler",
        "Visual amador que não transmite a qualidade real do seu serviço",
        "Visitante entra, não entende o diferencial e sai sem chamar no WhatsApp",
      ],
      afterTitle: "Presença de alta conversão",
      afterPoints: [
        "Site rápido, responsivo e com narrativa clara orientada à decisão",
        "Simulador ou botões estratégicos de WhatsApp com resumo preenchido",
        "Estrutura leve e otimizada para aparecer bem no Google e gerar confiança",
      ],
      solutionName: "Sites Institucionais & Landing Pages · Base NorteClima",
      solutionSummary:
        "Construímos sua presença digital do zero com foco em clareza, velocidade no celular e contatos qualificados no WhatsApp.",
      whatsappUrl: buildWhatsAppUrl(
        "Olá, Samuel! Quero um site moderno e rápido da GS Group focado em gerar mais contatos no WhatsApp."
      ),
      ctaLabel: "Quero um site que converte",
    },
    {
      id: "agenda",
      tabLabel: "Agenda bagunçada",
      shortTag: "ATENDIMENTO & AGENDA",
      beforeTitle: "Vai-e-volta infinito no WhatsApp",
      beforePoints: [
        "Horas perdidas respondendo quais horários ainda estão livres",
        "Choque de agendamentos entre profissionais ou cadernos rasurados",
        "Clientes esquecendo o horário marcado e deixando janelas vazias",
      ],
      afterTitle: "Agenda sob controle",
      afterPoints: [
        "Agendamento online em 4 passos por serviço, profissional e horário livre",
        "Código de confirmação (AG-YYYY-NNNN) e lembrete pronto para WhatsApp",
        "Painel diário da recepção com visão clara e zero choque de horários",
      ],
      solutionName: "Agendamento Inteligente · Base Aura Agenda",
      solutionSummary:
        "Entregamos o Aura Agenda personalizado com sua marca, seus serviços e sua equipe para organizar o dia a dia.",
      whatsappUrl: buildWhatsAppUrl(
        "Olá, Samuel! Quero organizar minha agenda e reduzir faltas com o sistema Aura Agenda da GS Group."
      ),
      ctaLabel: "Organizar minha agenda no WhatsApp",
    },
    {
      id: "estoque",
      tabLabel: "Estoque no escuro",
      shortTag: "ESTOQUE & PEDIDOS",
      beforeTitle: "Saldo furado e venda perdida",
      beforePoints: [
        "Vender item que já acabou no depósito por falta de baixa automática",
        "Descobrir que o produto mais vendido zerou só na hora do pedido",
        "Pedidos misturados entre balcão, WhatsApp e entrega sem rastreio",
      ],
      afterTitle: "Controle auditável",
      afterPoints: [
        "Saldo real atualizado com baixa automática a cada pedido lançado",
        "Alertas visuais de estoque mínimo com pedido de reposição no WhatsApp",
        "Histórico auditável de movimentações e exportação rápida em CSV",
      ],
      solutionName: "Controle Operacional · Base Pulso Estoque",
      solutionSummary:
        "Implantamos o Pulso Estoque adaptado ao seu catálogo e canais de venda para enxergar cada unidade com clareza.",
      whatsappUrl: buildWhatsAppUrl(
        "Olá, Samuel! Quero controlar meu estoque e pedidos com o Pulso Estoque da GS Group."
      ),
      ctaLabel: "Controlar meu estoque no WhatsApp",
    },
  ] satisfies BottleneckItem[],
  gsGroup: {
    siteUrl:
      readOptionalUrl(process.env.NEXT_PUBLIC_GS_SITE_URL) ??
      "https://gs-group-web.vercel.app",
    siteFallbackUrl: buildWhatsAppUrl(
      "Olá, Samuel! Quero conhecer melhor os serviços e demos da GS Group."
    ),
    systems: [
      {
        id: "odo",
        slug: "odo",
        code: "01",
        badge: "Flagship autoral",
        name: "Odô",
        subtitle: "PWA Automotivo, Hodômetro Inteligente & Copiloto IA",
        segment: "Mobilidade & IA Multimodal",
        filterGroup: "vitrine-autoral",
        featured: true,
        coverSlot: "case-odo-capa.png",
        coverAlt: "Capa editorial do aplicativo Odô, copiloto automotivo com IA",
        painHook:
          "Aplicativo PWA mobile-first com interface v4 em temas Claro e Escuro. Traz o novo Hodômetro Inteligente com leitura por Bluetooth + GPS sob demanda, OBD-II e foto do painel, além de semáforo de revisões preventivas, Tabela FIPE e Copiloto IA com Google Gemini.",
        metrics: [
          { label: "Hodômetro", value: "BT + GPS / OBD-II / Foto" },
          { label: "Visão IA", value: "Google Gemini" },
          { label: "Revenda", value: "Passaporte PDF" },
        ],
        deliverables: [
          "Hodômetro Inteligente com confirmação de trajetos em 1 toque, suporte a Bluetooth + GPS, leitor OBD-II e foto do painel",
          "Semáforo de revisões (Em dia, Próximo e Atrasado) com exportação .ics para calendário",
          "Copiloto Gemini com OCR de notas fiscais, Termômetro de Preço Justo, Tabela FIPE e Passaporte de Revenda em PDF",
        ],
        tags: ["Next.js 15", "TypeScript", "Tailwind v4", "Prisma", "Google Gemini", "PWA"],
        url: readOptionalUrl(process.env.NEXT_PUBLIC_ODO_DEMO_URL) ?? "http://localhost:3006",
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi o app Odô com Hodômetro Inteligente e IA no seu portfólio e quero conversar sobre um projeto nesse nível."
        ),
      },
      {
        id: "vao",
        slug: "vao-arquitetura",
        code: "02",
        badge: "Vitrine autoral",
        name: "VÃO | Arquitetura",
        subtitle: "Estúdio de Arquitetura & Estudo Solar Interativo",
        segment: "Arquitetura & Direção Editorial",
        filterGroup: "vitrine-autoral",
        featured: true,
        coverSlot: "case-vao-capa.png",
        coverAlt: "Fachada minimalista em pedra calcária clara da Casa Calcário, projeto VÃO Arquitetura",
        painHook:
          "Site autoral de estúdio brasileiro de arquitetura minimalista desenvolvido com o GS Design Kit v4, combinando composição editorial suíça, vitrine horizontal e leitura técnica interativa.",
        metrics: [
          { label: "Vitrine", value: "4 obras" },
          { label: "Estudo Solar", value: "3x3 camadas" },
          { label: "Briefing", value: "Protocolo VAO" },
        ],
        deliverables: [
          "Vitrine horizontal de 4 obras selecionadas (Casa Calcário, Pavilhão Luz, Galeria Norte e Casa Brise)",
          "Estudo interativo da Casa Calcário em 3 camadas (Fotografia, Planta & Corte, Matéria) x 3 horários solares (08h, 13h, 17h)",
          "Drawer de briefing de projeto com geração de protocolo VAO e fluxo responsivo completo",
        ],
        tags: ["Next.js", "GS Design Kit v4", "Editorial", "Interatividade"],
        url: readOptionalUrl(process.env.NEXT_PUBLIC_VAO_DEMO_URL) ?? null,
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi o case VÃO | Arquitetura no seu portfólio e quero conversar sobre um site editorial nesse padrão."
        ),
      },
      {
        id: "casamare",
        slug: "casa-mare",
        code: "03",
        badge: "Vitrine autoral",
        name: "Casa Maré",
        subtitle: "Hotel Boutique Autoral & Motor de Reservas",
        segment: "Hotelaria & Pousadas",
        filterGroup: "vitrine-autoral",
        featured: true,
        coverSlot: "case-casa-mare-capa.png",
        coverAlt: "Capa editorial da Casa Maré, hotel boutique autoral com motor de reservas",
        painHook:
          "Experiência editorial de hotelaria boutique integrada a um motor real de reservas. Substitui planilhas de quartos por disponibilidade validada na hora, sem risco de reserva dupla.",
        metrics: [
          { label: "Visões", value: "Hóspede / Recepção" },
          { label: "Reserva", value: "RES-YYYY-NNNN" },
          { label: "Mapa", value: "7 dias" },
        ],
        deliverables: [
          "Busca por datas e hóspedes com bloqueio automático de períodos ocupados",
          "Checkout com código RES-YYYY-NNNN, voucher imprimível e envio no WhatsApp",
          "Acesso separado entre Visão Hóspede e Painel da Recepção com mapa de 7 dias",
        ],
        tags: ["Next.js", "TypeScript", "Reservas", "UX/UI"],
        url:
          readOptionalUrl(process.env.NEXT_PUBLIC_CASA_MARE_URL) ??
          "https://casa-mare-gs.vercel.app",
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi o projeto Casa Maré no seu portfólio e quero conversar sobre um site e motor de reservas sob medida."
        ),
      },
      {
        id: "casabaoshan",
        slug: "casa-baoshan",
        code: "04",
        badge: "Vitrine autoral",
        name: "Casa Baoshan",
        subtitle: "Gastronomia Chinesa Contemporânea & Experiência Editorial",
        segment: "Gastronomia & Direção de Arte",
        filterGroup: "vitrine-autoral",
        featured: true,
        coverSlot: "case-casa-baoshan-capa.png",
        coverAlt: "Capa editorial da Casa Baoshan, gastronomia chinesa contemporânea e experiência editorial",
        painHook:
          "Projeto autoral gastronômico com direção de arte em Laca e Nanquim (e modo Papel de Arroz), cardápio vivo com troca fotográfica sincronizada, ritual interativo do chá Oolong e reserva em drawer lateral.",
        metrics: [
          { label: "Temas", value: "Nanquim / Papel" },
          { label: "Cardápio", value: "Sticky Split" },
          { label: "Reserva", value: "Drawer BSN" },
        ],
        deliverables: [
          "Cardápio vivo interativo com troca de fotografia sincronizada por prato e categoria",
          "Módulo do Ritual do Chá Oolong com temperatura, tempo de infusão e harmonização",
          "Drawer lateral de reserva de mesa e encomenda com geração de protocolo BSN",
        ],
        tags: ["Next.js", "GS Design Kit", "Direção de Arte", "Gastronomia"],
        url: readOptionalUrl(process.env.NEXT_PUBLIC_CASA_BAOSHAN_URL) ?? null,
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi o projeto autoral Casa Baoshan no seu portfólio e quero conversar sobre uma experiência web nesse nível."
        ),
      },
      {
        id: "vertice",
        slug: "vertice-os",
        code: "05",
        badge: "Sistema de amostra",
        name: "Vértice OS",
        subtitle: "Gestão de Ordens de Serviço & Consulta Pública",
        segment: "Assistências Técnicas & Oficinas",
        filterGroup: "sistemas-amostra",
        painHook:
          "Substitui fichas de papel e reduz mensagens repetidas de clientes perguntando pelo reparo. A equipe gerencia a bancada em um painel claro enquanto o cliente acompanha o status pelo código da OS.",
        metrics: [
          { label: "Bancada", value: "Painel OS" },
          { label: "Cliente", value: "Consulta pública" },
          { label: "Saída", value: "Recibo A4" },
        ],
        deliverables: [
          "Painel operacional com indicadores da bancada, busca rápida e filtros por status",
          "Consulta pública pelo código da OS sem exigir login do cliente",
          "Diagnóstico, detalhamento de orçamento e comprovante técnico pronto para impressão em A4",
        ],
        tags: ["Next.js", "TypeScript", "Prisma", "Dashboard"],
        url:
          readOptionalUrl(process.env.NEXT_PUBLIC_VERTICE_OS_URL) ??
          "https://vertice-os-gs.vercel.app",
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi o Vértice OS no seu portfólio e quero um sistema assim para meu negócio."
        ),
      },
      {
        id: "aura",
        slug: "aura-agenda",
        code: "06",
        badge: "Sistema de amostra",
        name: "Aura Agenda",
        subtitle: "Agendamento Online & Painel da Recepção",
        segment: "Clínicas, Studios & Salões",
        filterGroup: "sistemas-amostra",
        painHook:
          "Elimina marcações manuais e choques de horário na agenda. O cliente reserva pelo celular em 4 passos simples e a recepção controla confirmações e lembretes no WhatsApp em uma única tela.",
        metrics: [
          { label: "Fluxo", value: "4 passos" },
          { label: "Agenda", value: "Zero choque" },
          { label: "Lembrete", value: "WhatsApp" },
        ],
        deliverables: [
          "Fluxo público mobile-first em 4 passos com código de confirmação e bloqueio de horários ocupados",
          "Painel da recepção com visão diária por profissional e controle rápido de status",
          "Mensagens prontas de confirmação e lembrete no WhatsApp para reduzir faltas",
        ],
        tags: ["Next.js", "TypeScript", "Prisma", "Agendamento"],
        url:
          readOptionalUrl(process.env.NEXT_PUBLIC_AURA_AGENDA_URL) ??
          "https://aura-agenda-gs.vercel.app",
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi o Aura Agenda no seu portfólio e quero um sistema assim para meu negócio."
        ),
      },
      {
        id: "pulso",
        slug: "pulso-estoque",
        code: "07",
        badge: "Sistema de amostra",
        name: "Pulso Estoque",
        subtitle: "Controle de Estoque, Pedidos & Reposição",
        segment: "Comércios, Lojas & Distribuidoras",
        filterGroup: "sistemas-amostra",
        painHook:
          "Tira o controle de mercadorias das planilhas manuais. Integra entradas, saídas e pedidos por canal com baixa automática, alertas de estoque mínimo e histórico auditável.",
        metrics: [
          { label: "Pedidos", value: "Baixa auto" },
          { label: "Alertas", value: "Estoque mínimo" },
          { label: "Relatório", value: "Exportação CSV" },
        ],
        deliverables: [
          "Pedidos por canal (balcão, WhatsApp, delivery e atacado) com baixa automática e estorno ao cancelar",
          "Alertas de estoque mínimo com pedido rápido de reposição direto no WhatsApp",
          "Histórico auditável de movimentações e exportação em CSV",
        ],
        tags: ["Next.js", "TypeScript", "Prisma", "Gestão"],
        url:
          readOptionalUrl(process.env.NEXT_PUBLIC_PULSO_ESTOQUE_URL) ??
          "https://pulso-estoque-gs.vercel.app",
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi o Pulso Estoque no seu portfólio e quero um sistema assim para meu negócio."
        ),
      },
      {
        id: "rumo",
        slug: "rumo-crm",
        code: "08",
        badge: "Sistema de amostra",
        name: "Rumo CRM",
        subtitle: "Funil Comercial Kanban & Orçamentos",
        segment: "Vendas & Prestadores de Serviço",
        filterGroup: "sistemas-amostra",
        painHook:
          "Evita perder contatos no meio das conversas do WhatsApp: centraliza cada negociação no funil Kanban, mantém o histórico de interações e monta propostas prontas em segundos.",
        metrics: [
          { label: "Funil", value: "Kanban 4 etapas" },
          { label: "Proposta", value: "WhatsApp" },
          { label: "Painel", value: "KPIs reais" },
        ],
        deliverables: [
          "Quadro Kanban em 4 etapas (Novo Lead, Em Contato, Orçamento Enviado e Fechado) com busca e filtros",
          "Indicadores de valor em aberto, taxa de conversão, ticket médio e fechados no mês",
          "Gerador de orçamento com itens, desconto, prazo e link pronto para envio no WhatsApp",
        ],
        tags: ["Next.js", "TypeScript", "Kanban", "CRM"],
        url: readOptionalUrl(process.env.NEXT_PUBLIC_RUMO_CRM_URL) ?? "http://localhost:3009",
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi o Rumo CRM no seu portfólio e quero um funil comercial assim para minha equipe."
        ),
      },
      {
        id: "norteclima",
        slug: "norteclima",
        code: "09",
        badge: "Sistema de amostra",
        name: "NorteClima",
        subtitle: "Landing Page Comercial & Simulador de Orçamento",
        segment: "Serviços Locais & Captação",
        filterGroup: "sistemas-amostra",
        painHook:
          "Página comercial construída para converter visitas em pedidos qualificados. Em vez de um formulário genérico, oferece um simulador transparente que entrega o pedido pronto para o atendimento.",
        metrics: [
          { label: "Estimativa", value: "Cálculo na hora" },
          { label: "Protocolo", value: "ORC-YYYY" },
          { label: "Captação", value: "WhatsApp" },
        ],
        deliverables: [
          "Simulador instantâneo de orçamento com cálculo transparente por serviço",
          "Comparativo direto entre atendimento avulso e plano preventivo recorrente",
          "Geração de protocolo ORC e envio automático do resumo preenchido para o WhatsApp",
        ],
        tags: ["Next.js", "Tailwind CSS", "Conversão", "SEO Local"],
        url:
          readOptionalUrl(process.env.NEXT_PUBLIC_LANDING_DEMO_URL) ??
          "https://norteclima-gs.vercel.app",
        whatsappFallbackUrl: buildWhatsAppUrl(
          "Olá, Samuel! Vi a landing page NorteClima no seu portfólio e quero uma página de conversão assim."
        ),
      },
    ] satisfies GsSystemItem[],
  },
  lab: {
    flipOs: {
      slug: "flip-os",
      badge: "Game · Criação & Parceria",
      title: "Flip OS",
      description:
        "Jogo autoral criado por Samuel Vitor em parceria com Gabriel (Hama Sakis), responsável pelo polimento do jogo. Um laboratório de jogabilidade, identidade própria e atenção obsessiva aos detalhes de experiência.",
      backstagePoints: [
        "Criação original e direção de conceito por Samuel Vitor",
        "Polimento de experiência, acabamento e feel por Gabriel (Hama Sakis)",
        "Foco em ritmo de jogo, identidade visual própria e micro-detalhes que prendem o jogador",
      ],
      tags: ["Game", "Criação Autoral", "Polimento: Gabriel (Hama Sakis)"],
    },
    phpApp: {
      slug: "gerenciador-vida-php",
      badge: "Projeto Autoral · PHP · Open Source",
      title: "App de Gerenciamento de Vida & Anotações",
      description:
        "Aplicação prática construída em PHP para centralizar rotina, tarefas e anotações pessoais em uma interface direta e sem distrações.",
      tags: ["PHP", "Produtividade", "Código Aberto"],
      repoUrl: "https://github.com/sansofwar/GS-Group",
    },
  },
  processSteps: [
    {
      step: "01",
      title: "Escuta da rotina real",
      description:
        "Mapeamos onde a operação perde tempo, quais dados se espalham no WhatsApp e qual fluxo resolve o gargalo sem complicar o uso diário.",
    },
    {
      step: "02",
      title: "Direção e escopo",
      description:
        "Fechamos arquitetura visual, telas prioritárias e prazo realista antes de escrever código em produção.",
    },
    {
      step: "03",
      title: "Engenharia limpa e escalável",
      description:
        "Construção em Next.js, TypeScript, Tailwind CSS e Prisma, priorizando leitura clara no celular, código sustentável e controle total do produto.",
    },
    {
      step: "04",
      title: "Validação no navegador",
      description:
        "Em vez de apresentar apenas promessas em PDF, entregamos telas e fluxos testáveis para você validar antes da publicação.",
    },
  ] satisfies ProcessStep[],
} as const;
