"use client";

import { useState } from "react";
import { ArrowUpRight, Check, CheckCircle2, Copy, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/portfolio";

const TOPICS = [
  "Projeto sob medida (GS Group)",
  "Site institucional ou landing page",
  "Oportunidade em TI",
  "Parceria ou ideia",
] as const;

interface ContactSuccess {
  protocol: string;
  message: string;
  whatsappUrl: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ContactSuccess | null>(null);
  const [copiedProtocol, setCopiedProtocol] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedContact || trimmedMessage.length < 5) {
      setError("Preencha nome, contato e uma mensagem curta antes de enviar.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          contact: trimmedContact,
          topic,
          message: trimmedMessage,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        protocol?: string;
        message?: string;
        whatsappUrl?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        setError(
          payload?.message ??
            "Não foi possível registrar sua mensagem agora. Você pode chamar direto no WhatsApp."
        );
        return;
      }

      const fallbackWhatsApp = buildWhatsAppUrl(
        `Olá, Samuel! Enviei uma mensagem pelo portfólio (${payload.protocol ?? "sem protocolo"}) sobre "${topic}": ${trimmedMessage}`
      );

      setResult({
        protocol: payload.protocol ?? "MSG-2026-0001",
        message:
          payload.message ??
          "Mensagem registrada com sucesso. Se quiser agilizar, continue direto no WhatsApp.",
        whatsappUrl: payload.whatsappUrl || fallbackWhatsApp,
      });
    } catch {
      setError("Falha de conexão ao enviar. Tente novamente ou chame direto no WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyProtocol() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.protocol);
      setCopiedProtocol(true);
      window.setTimeout(() => setCopiedProtocol(false), 2000);
    } catch {
      setCopiedProtocol(false);
    }
  }

  function handleReset() {
    setResult(null);
    setError(null);
    setName("");
    setContact("");
    setMessage("");
    setTopic(TOPICS[0]);
  }

  if (result) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full flex-col justify-between gap-5 rounded-xl border border-[var(--accent-primary)]/45 bg-[var(--bg)] p-6"
      >
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>201 Created • Mensagem recebida</span>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Protocolo de atendimento
                </p>
                <p className="mt-0.5 font-mono text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  {result.protocol}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleCopyProtocol()}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/60"
              >
                {copiedProtocol ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {result.message}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <a
            href={result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 text-sm font-semibold text-[var(--accent-primary-foreground)] transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Continuar no WhatsApp</span>
            <ArrowUpRight className="interactive-arrow h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Nova mensagem
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(event)}
      noValidate
      className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
          Enviar mensagem direta
        </span>
        <span className="rounded bg-sky-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-600 dark:text-sky-300">
          POST /api/contact
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="space-y-1.5">
          <span className="block text-xs font-medium text-[var(--text-secondary)]">Seu nome</span>
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex.: Marina Costa"
            className="min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </label>

        <label className="space-y-1.5">
          <span className="block text-xs font-medium text-[var(--text-secondary)]">
            WhatsApp ou e-mail
          </span>
          <input
            type="text"
            name="contact"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="(84) 99999-0000 ou e-mail"
            className="min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="block text-xs font-medium text-[var(--text-secondary)]">Assunto</span>
        <select
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
        >
          {TOPICS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="block space-y-1.5">
        <span className="block text-xs font-medium text-[var(--text-secondary)]">
          Como posso ajudar?
        </span>
        <textarea
          name="message"
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Conte em poucas linhas o que você quer construir ou melhorar."
          className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
        />
      </label>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs font-medium text-amber-700 dark:text-amber-300"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--accent-primary-foreground)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{submitting ? "Enviando..." : "Enviar e gerar protocolo"}</span>
      </button>
    </form>
  );
}
