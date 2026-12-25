"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Search, X, ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { BrandMark } from "@/components/BrandMark";
import { ThemeSegmentedBar, ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const openCommandPalette = () => {
    setDrawerOpen(false);
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-[60px] border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-sm md:h-[68px]">
        <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap text-[var(--text-primary)] transition-opacity hover:opacity-85"
          >
            <BrandMark size={26} />
            <span className="font-display whitespace-nowrap text-[15px] font-bold tracking-[-0.02em] sm:text-[16px]">
              {portfolioConfig.name}
            </span>
            <span className="font-mono-tech hidden whitespace-nowrap text-[12px] text-[var(--text-muted)] sm:inline">
              / {portfolioConfig.company}
            </span>
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-0.5 md:flex lg:gap-1"
          >
            {portfolioConfig.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${
                  item.desktopOnly ? "hidden lg:inline-flex" : "inline-flex"
                } min-h-[44px] items-center whitespace-nowrap rounded-[4px] px-2.5 text-[14px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--text-primary)] lg:px-3`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Abrir paleta de comandos"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] lg:px-3"
            >
              <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              <span className="hidden lg:inline">Buscar</span>
              <kbd className="font-mono-tech hidden rounded-[3px] border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--text-primary)] lg:inline">
                Ctrl+K
              </kbd>
            </button>

            <ThemeToggle showLabelOnXl />

            <a
              href={portfolioConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[4px] bg-[var(--accent)] px-3.5 text-[14px] font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)] xl:px-4"
            >
              <span className="xl:hidden">WhatsApp</span>
              <span className="hidden xl:inline">Falar no WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Abrir paleta de comandos"
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir navegação"
              aria-expanded={drawerOpen}
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[var(--bg)] md:hidden"
          style={{ height: "100dvh" }}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <div className="flex h-[60px] items-center justify-between border-b border-[var(--border)] px-4">
            <Link
              href="/"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap text-[var(--text-primary)]"
            >
              <BrandMark size={26} />
              <span className="font-display text-[16px] font-bold">
                {portfolioConfig.name}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Fechar navegação"
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between overflow-y-auto p-4">
            <nav aria-label="Navegação mobile" className="flex flex-col gap-2">
              {portfolioConfig.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex min-h-[48px] items-center justify-between rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-4 text-[16px] font-medium text-[var(--text-primary)]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-[12px] text-[var(--text-muted)]">
                    -&gt;
                  </span>
                </Link>
              ))}
            </nav>

            <div className="mt-6 flex flex-col gap-3 border-t border-[var(--border)] pt-4">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  Aparência
                </span>
                <ThemeSegmentedBar />
              </div>

              <button
                type="button"
                onClick={openCommandPalette}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-[15px] font-medium text-[var(--text-primary)]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Abrir paleta de comandos (Ctrl+K)</span>
              </button>

              <a
                href={portfolioConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-[var(--accent)] px-4 text-[15px] font-semibold text-[var(--accent-foreground)]"
              >
                <span>Falar no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
