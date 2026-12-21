"use client";

import { Command } from "lucide-react";
import { openCommandPalette } from "./CommandPalette";

export function HeroShortcutButton() {
  return (
    <button
      type="button"
      onClick={openCommandPalette}
      className="inline-flex items-center gap-2 rounded-lg border border-transparent px-3 py-3 font-mono text-xs text-[var(--text-muted)] transition-colors duration-200 hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] cursor-pointer"
    >
      <Command className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Atalhos</span>
      <kbd className="rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-1.5 py-0.5 text-[10px] text-[var(--text-secondary)]">
        Ctrl+K
      </kbd>
    </button>
  );
}
