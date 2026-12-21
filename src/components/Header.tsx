"use client";

import { useEffect, useState } from "react";
import { Command } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { openCommandPalette } from "./CommandPalette";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 h-16 bg-[var(--bg)]/85 backdrop-blur-md transition-colors duration-200 ${
        scrolled ? "border-b border-[var(--border)]" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#topo"
          className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
          aria-label="Ir para o topo - Samuel Vitor"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] font-display text-sm font-extrabold tracking-tight text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[var(--accent-primary)]/60">
            {portfolioConfig.monogram}
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[var(--accent-primary)]"
            />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold leading-none tracking-tight text-[var(--text-primary)]">
              {portfolioConfig.name}
            </span>
            <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] sm:inline">
              {portfolioConfig.company}
            </span>
          </div>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 md:flex"
        >
          {portfolioConfig.navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Abrir paleta de comandos (Ctrl+K)"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)] cursor-pointer"
          >
            <Command className="h-3 w-3" aria-hidden="true" />
            <span>Ctrl+K</span>
          </button>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
