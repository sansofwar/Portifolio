"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "E-mail copiado" : `Copiar e-mail ${email}`}
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[var(--status-ok-text)]" aria-hidden="true" />
          <span>Copiado</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
          <span>Copiar</span>
        </>
      )}
    </button>
  );
}
