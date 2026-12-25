"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Github,
  MessageCircle,
  Moon,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  keywords: string;
  kind: "nav" | "external" | "copy-email" | "toggle-theme";
  href?: string;
}

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  }
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const navItems: PaletteAction[] = [
      {
        id: "nav-topo",
        group: "Navegação",
        label: "Início (GET /)",
        hint: "/",
        keywords: "inicio hero topo samuel",
        kind: "nav",
        href: "/",
      },
      {
        id: "nav-sobre",
        group: "Navegação",
        label: "Sobre Samuel Vitor & GS Group",
        hint: "/sobre",
        keywords: "sobre trajetoria industria ti gs group gabriel victor",
        kind: "nav",
        href: "/sobre",
      },
      {
        id: "nav-api-docs",
        group: "Navegação",
        label: "Documentação da API REST",
        hint: "/api-docs",
        keywords: "api docs endpoints rest curl json profile projects health contact",
        kind: "nav",
        href: "/api-docs",
      },
      {
        id: "nav-sistemas",
        group: "Navegação",
        label: "Projetos & Vitrine de Sistemas",
        hint: "/#sistemas",
        keywords: "sistemas projetos casa mare rumo crm vertice os aura agenda pulso estoque norteclima odo demos",
        kind: "nav",
        href: "/#sistemas",
      },
      {
        id: "nav-laboratorio",
        group: "Navegação",
        label: "Laboratório, Explorador API & Flip OS",
        hint: "/#laboratorio",
        keywords: "laboratorio api rest endpoints curl flip os gabriel hama sakis php github",
        kind: "nav",
        href: "/#laboratorio",
      },
      {
        id: "nav-contato",
        group: "Navegação",
        label: "Contato & POST /api/contact",
        hint: "/#contato",
        keywords: "contato whatsapp email github post",
        kind: "nav",
        href: "/#contato",
      },
    ];

    const caseItems: PaletteAction[] = portfolioConfig.gsGroup.systems.map((sys) => ({
      id: `case-${sys.slug}`,
      group: "Estudos de caso",
      label: `Estudo de caso: ${sys.name}`,
      hint: `/projetos/${sys.slug}`,
      keywords: `${sys.name} ${sys.segment} estudo caso projeto ${sys.slug}`,
      kind: "nav",
      href: `/projetos/${sys.slug}`,
    }));

    const demoItems: PaletteAction[] = portfolioConfig.gsGroup.systems.map((sys) => ({
      id: `demo-${sys.id}`,
      group: "Demos GS Group",
      label: sys.url ? `Abrir ${sys.name}` : `Solicitar demo: ${sys.name}`,
      hint: sys.segment,
      keywords: `${sys.name} ${sys.segment} demo gs group`,
      kind: "external",
      href: sys.url ?? sys.whatsappFallbackUrl,
    }));

    const contactItems: PaletteAction[] = [
      {
        id: "action-whatsapp",
        group: "Contato rápido",
        label: `Chamar no WhatsApp (${portfolioConfig.contact.whatsappDisplay})`,
        hint: "Abrir conversa",
        keywords: "whatsapp telefone falar conversar mensagem",
        kind: "external",
        href: portfolioConfig.contact.whatsappUrl,
      },
      {
        id: "action-copy-email",
        group: "Contato rápido",
        label: `Copiar e-mail (${portfolioConfig.contact.email})`,
        hint: copiedEmail ? "Copiado ✓" : "Copiar",
        keywords: "email copiar correio samuekvitor",
        kind: "copy-email",
      },
      {
        id: "action-github",
        group: "Contato rápido",
        label: `GitHub (${portfolioConfig.contact.githubDisplay})`,
        hint: "Abrir perfil",
        keywords: "github codigo open source sansofwar",
        kind: "external",
        href: portfolioConfig.contact.githubUrl,
      },
      {
        id: "action-theme",
        group: "Preferências",
        label: "Alternar tema Claro / Escuro",
        hint: "Aparência",
        keywords: "tema claro escuro dark light",
        kind: "toggle-theme",
      },
    ];

    return [...navItems, ...caseItems, ...demoItems, ...contactItems];
  }, [copiedEmail]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(term) ||
        a.group.toLowerCase().includes(term) ||
        a.keywords.toLowerCase().includes(term)
    );
  }, [actions, query]);

  const runAction = useCallback(
    (action: PaletteAction) => {
      if (action.kind === "nav" && action.href) {
        setOpen(false);
        if (action.href.startsWith("/#") && window.location.pathname === "/") {
          const hash = action.href.slice(1);
          const target = document.querySelector(hash);
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
            return;
          }
        }
        router.push(action.href);
        return;
      }

    if (action.kind === "external" && action.href) {
      setOpen(false);
      window.open(action.href, "_blank", "noopener,noreferrer");
      return;
    }

    if (action.kind === "copy-email") {
      navigator.clipboard?.writeText(portfolioConfig.contact.email).catch(() => {});
      setCopiedEmail(true);
      setTimeout(() => {
        setCopiedEmail(false);
        setOpen(false);
      }, 900);
      return;
    }

    if (action.kind === "toggle-theme") {
      const root = document.documentElement;
      const isDark = root.classList.contains("dark");
      const next = isDark ? "light" : "dark";
      root.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem("samuel-portfolio-theme", next);
      } catch {
      }
      setOpen(false);
    }
  },
  [router]
  );

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }

    function onOpenEvent() {
      setOpen(true);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Atalhos rápidos do portfólio"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-xs sm:pt-28"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((prev) =>
                  filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
                );
              } else if (e.key === "Enter" && filtered[activeIndex]) {
                e.preventDefault();
                runAction(filtered[activeIndex]);
              }
            }}
            placeholder="Ir para seção, abrir demo, copiar e-mail..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fechar paleta de comandos"
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-3 py-8 text-center font-mono text-xs text-[var(--text-muted)]">
              Nenhum atalho encontrado para &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => runAction(item)}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                      selected
                        ? "bg-[var(--accent-primary-soft)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-elevated)]"
                    }`}
                  >
                    <span className="inline-flex min-w-0 items-center gap-2.5">
                      {item.kind === "nav" && (
                        <Compass className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                      )}
                      {item.kind === "copy-email" &&
                        (copiedEmail ? (
                          <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                        ))}
                      {item.kind === "toggle-theme" && (
                        <Moon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-indigo)]" />
                      )}
                      {item.kind === "external" && item.id === "action-whatsapp" && (
                        <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                      )}
                      {item.kind === "external" && item.id === "action-github" && (
                        <Github className="h-3.5 w-3.5 shrink-0 text-[var(--text-primary)]" />
                      )}
                      {item.kind === "external" && item.id.startsWith("demo-") && (
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                      )}
                      <span className="truncate font-medium">{item.label}</span>
                    </span>

                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                      <span>{item.hint}</span>
                      {item.kind === "external" && <ArrowUpRight className="h-3 w-3" />}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
          <span>↑↓ navegar • Enter executar</span>
          <span>Esc fechar</span>
        </div>
      </div>
    </div>
  );
}
