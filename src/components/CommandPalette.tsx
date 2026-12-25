"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { useTheme } from "@/components/ThemeProvider";

interface CommandItem {
  id: string;
  group: "Navegação" | "Aparência" | "Projetos & Sistemas" | "Contato Rápido" | "Assinatura";
  label: string;
  hint: string;
  keywords: string;
  action: () => void;
}

const RACCOON_DETAILS = [
  { key: "Turno", value: "Noturno · foco silencioso" },
  { key: "Hábito", value: "Resolver gargalos reais sem fazer barulho" },
  { key: "Padrão", value: "Código próprio, sem mensalidade presa" },
  { key: "Combustível", value: "Café passado na hora" },
];

export function CommandPalette() {
  const router = useRouter();
  const { setPreference } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [raccoonPanelOpen, setRaccoonPanelOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setRaccoonPanelOpen(false);
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
        setRaccoonPanelOpen(false);
      }
    };

    const handleCustomOpen = () => {
      setRaccoonPanelOpen(false);
      setOpen(true);
    };

    const handleRaccoonOpen = () => {
      setOpen(false);
      setRaccoonPanelOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);
    window.addEventListener("open-raccoon-note", handleRaccoonOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
      window.removeEventListener("open-raccoon-note", handleRaccoonOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const navigateTo = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const baseCommands = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-home",
        group: "Navegação",
        label: "Início · Painel Bento",
        hint: "Início",
        keywords: "inicio home bento",
        action: () => navigateTo("/"),
      },
      {
        id: "nav-especialidade",
        group: "Navegação",
        label: "Especialidade · Antes e Depois",
        hint: "#especialidade",
        keywords: "especialidade antes depois planilhas gargalos",
        action: () => navigateTo("/#especialidade"),
      },
      {
        id: "nav-projetos",
        group: "Navegação",
        label: "Projetos & Sistemas (9 cases)",
        hint: "#projetos",
        keywords: "projetos sistemas portfolio cases autorais gestao",
        action: () => navigateTo("/#projetos"),
      },
      {
        id: "nav-sobre",
        group: "Navegação",
        label: "Sobre & Método",
        hint: "/sobre",
        keywords: "sobre trajetoria gs group samuel",
        action: () => navigateTo("/sobre"),
      },
      {
        id: "theme-system",
        group: "Aparência",
        label: "Tema: Sistema",
        hint: "Segue o aparelho",
        keywords: "tema aparencia sistema padrao automatico",
        action: () => {
          setPreference("system");
          setOpen(false);
        },
      },
      {
        id: "theme-light",
        group: "Aparência",
        label: "Tema: Claro",
        hint: "Papel mineral fosco",
        keywords: "tema aparencia claro light dia",
        action: () => {
          setPreference("light");
          setOpen(false);
        },
      },
      {
        id: "theme-dark",
        group: "Aparência",
        label: "Tema: Escuro",
        hint: "Ardósia grafite",
        keywords: "tema aparencia escuro dark noite",
        action: () => {
          setPreference("dark");
          setOpen(false);
        },
      },
      {
        id: "contact-form",
        group: "Contato Rápido",
        label: "Enviar mensagem pelo formulário",
        hint: "#contato",
        keywords: "contato mensagem formulario protocolo",
        action: () => navigateTo("/#contato"),
      },
      {
        id: "contact-wa",
        group: "Contato Rápido",
        label: "Abrir WhatsApp direto",
        hint: portfolioConfig.contact.whatsappDisplay,
        keywords: "whatsapp telefone falar conversar",
        action: () => {
          setOpen(false);
          window.open(portfolioConfig.contact.whatsappUrl, "_blank", "noopener,noreferrer");
        },
      },
    ];

    const projectItems: CommandItem[] = portfolioConfig.gsGroup.systems.map((sys) => ({
      id: `proj-${sys.slug}`,
      group: "Projetos & Sistemas",
      label: `${sys.code} / ${sys.name}`,
      hint: sys.segment,
      keywords: `${sys.name} ${sys.subtitle} ${sys.segment} ${sys.tags.join(" ")}`.toLowerCase(),
      action: () => navigateTo(`/projetos/${sys.slug}`),
    }));

    return [...navItems, ...projectItems];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setPreference]);

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchesEasterEgg =
      q.includes("guaxinim") ||
      q.includes("raccoon") ||
      q.includes("noturno") ||
      q.includes("nocturno") ||
      q.includes("cafe") ||
      q.includes("café");

    const results = q
      ? baseCommands.filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.hint.toLowerCase().includes(q) ||
            item.keywords.includes(q)
        )
      : baseCommands;

    if (matchesEasterEgg) {
      const secretCommand: CommandItem = {
        id: "easter-raccoon",
        group: "Assinatura",
        label: "Assinatura do Guaxinim",
        hint: "Nota de bastidor",
        keywords: "guaxinim raccoon noturno cafe",
        action: () => {
          setOpen(false);
          setRaccoonPanelOpen(true);
        },
      };
      return [secretCommand, ...results];
    }

    return results;
  }, [baseCommands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleListKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filteredCommands.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      filteredCommands[activeIndex]?.action();
    }
  };

  if (!open && !raccoonPanelOpen) return null;

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0F141C]/55 px-4 pt-[12svh] backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Paleta de comandos"
        >
          <div
            className="w-full max-w-[620px] overflow-hidden rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4">
              <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleListKeyDown}
                placeholder="Buscar projeto, seção ou atalho..."
                aria-label="Buscar projeto, seção ou atalho"
                className="h-[52px] w-full bg-transparent text-[16px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar paleta de comandos"
                className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[4px] text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[56svh] overflow-y-auto p-2">
              {filteredCommands.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <p className="text-[14px] text-[var(--text-secondary)]">
                    Nenhum item encontrado para &ldquo;{query}&rdquo;.
                  </p>
                  <p className="font-mono-tech mt-1 text-[12px] text-[var(--text-muted)]">
                    Dica: tente buscar por Odô, VÃO, tema ou guaxinim.
                  </p>
                </div>
              ) : (
                <ul role="listbox" className="flex flex-col gap-1">
                  {filteredCommands.map((item, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <li key={item.id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={item.action}
                          onMouseEnter={() => setActiveIndex(idx)}
                          className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[4px] px-3 py-2 text-left transition-colors ${
                            isSelected
                              ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                              : "text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]"
                          }`}
                        >
                          <div className="min-w-0">
                            <span className="font-mono-tech block text-[11px] uppercase tracking-[0.04em] text-[var(--text-muted)]">
                              {item.group}
                            </span>
                            <span className="block truncate text-[14px] font-semibold">
                              {item.label}
                            </span>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <span className="font-mono-tech hidden text-[12px] text-[var(--text-muted)] sm:inline">
                              {item.hint}
                            </span>
                            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-[12px] text-[var(--text-muted)]">
              <span className="font-mono-tech">↑↓ navegar · Enter abrir · Esc fechar</span>
              <span className="font-mono-tech hidden sm:inline">Samuel Vitor · GS Group</span>
            </div>
          </div>
        </div>
      )}

      {raccoonPanelOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F141C]/55 px-4 backdrop-blur-[2px]"
          onClick={() => setRaccoonPanelOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Nota de bastidor do guaxinim"
        >
          <div
            className="w-full max-w-[480px] overflow-hidden rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-3">
              <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--accent)]">
                Nota de bastidor · Assinatura
              </span>
              <button
                type="button"
                onClick={() => setRaccoonPanelOpen(false)}
                aria-label="Fechar nota de bastidor"
                className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[4px] text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                Turno noturno ativo
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Curiosidade noturna, café passado e código sem atalho. Obrigado por explorar o
                portfólio nos detalhes.
              </p>

              <dl className="mt-5 divide-y divide-[var(--border)] rounded-[4px] border border-[var(--border)] bg-[var(--surface-elevated)] px-4">
                {RACCOON_DETAILS.map((item) => (
                  <div
                    key={item.key}
                    className="flex flex-col justify-between gap-1 py-2.5 text-[13px] sm:flex-row sm:items-center"
                  >
                    <dt className="font-mono-tech font-bold text-[var(--text-muted)]">
                      {item.key}
                    </dt>
                    <dd className="font-mono-tech text-[var(--text-primary)]">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setRaccoonPanelOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] bg-[var(--accent)] px-5 text-[14px] font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
