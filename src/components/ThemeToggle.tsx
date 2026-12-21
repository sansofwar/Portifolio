"use client";

import { Moon, Sun } from "lucide-react";

const THEME_STORAGE_KEY = "samuel-portfolio-theme";

export function ThemeToggle() {
  function handleToggle() {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    const nextTheme = isDark ? "light" : "dark";

    root.classList.toggle("dark", nextTheme === "dark");

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Alternar entre tema claro e escuro"
      title="Alternar tema"
      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] cursor-pointer"
    >
      <span className="inline-flex items-center gap-1.5 dark:hidden">
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Escuro</span>
      </span>
      <span className="hidden items-center gap-1.5 dark:inline-flex">
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Claro</span>
      </span>
    </button>
  );
}
