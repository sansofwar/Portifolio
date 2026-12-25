"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useTheme, type ThemePreference } from "@/components/ThemeProvider";

const THEME_OPTIONS: {
  id: ThemePreference;
  label: string;
  description: string;
  ariaLabel: string;
  icon: typeof Monitor;
}[] = [
  {
    id: "system",
    label: "Sistema",
    description: "Segue o aparelho",
    ariaLabel: "Usar tema do sistema (padrão)",
    icon: Monitor,
  },
  {
    id: "light",
    label: "Claro",
    description: "Papel mineral fosco",
    ariaLabel: "Ativar tema claro",
    icon: Sun,
  },
  {
    id: "dark",
    label: "Escuro",
    description: "Ardósia grafite",
    ariaLabel: "Ativar tema escuro",
    icon: Moon,
  },
];

export function ThemeToggle({ showLabelOnXl = false }: { showLabelOnXl?: boolean }) {
  const { preference, mounted, setPreference } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activePref: ThemePreference = mounted ? preference : "system";
  const currentOption =
    THEME_OPTIONS.find((item) => item.id === activePref) ?? THEME_OPTIONS[0];
  const ActiveIcon = currentOption.icon;

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Seleção de tema da interface. Atual: ${currentOption.label}`}
        className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] ${
          showLabelOnXl ? "px-2.5 xl:px-3" : "px-2.5"
        }`}
      >
        <ActiveIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
        {showLabelOnXl && (
          <span className="hidden whitespace-nowrap xl:inline">{currentOption.label}</span>
        )}
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Seleção de tema da interface"
          className="absolute right-0 z-50 mt-2 w-[196px] overflow-hidden rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] p-1 shadow-lg"
        >
          {THEME_OPTIONS.map((option) => {
            const Icon = option.icon;
            const isSelected = activePref === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                aria-label={option.ariaLabel}
                onClick={() => {
                  setPreference(option.id);
                  setOpen(false);
                }}
                className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[3px] px-2.5 py-2 text-left transition-colors ${
                  isSelected
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="flex flex-col">
                    <span className="text-[13px] font-semibold leading-tight">
                      {option.label}
                    </span>
                    <span className="text-[11px] leading-tight text-[var(--text-muted)]">
                      {option.description}
                    </span>
                  </span>
                </span>
                {isSelected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ThemeSegmentedBar({ onSelect }: { onSelect?: () => void }) {
  const { preference, mounted, setPreference } = useTheme();
  const activePref: ThemePreference = mounted ? preference : "system";

  return (
    <div
      role="radiogroup"
      aria-label="Seleção de tema da interface"
      className="grid grid-cols-3 gap-1.5 rounded-[4px] border border-[var(--border)] bg-[var(--surface-elevated)] p-1"
    >
      {THEME_OPTIONS.map((option) => {
        const Icon = option.icon;
        const isSelected = activePref === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={option.ariaLabel}
            onClick={() => {
              setPreference(option.id);
              onSelect?.();
            }}
            className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[3px] px-2 text-[13px] font-semibold transition-colors ${
              isSelected
                ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
                : "text-[var(--text-primary)] hover:bg-[var(--surface)]"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
