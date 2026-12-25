"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, RotateCcw } from "lucide-react";

const TOPICS = [
  "Sistema sob medida (GS Group)",
  "Site comercial ou landing page",
  "Oportunidade na área de TI",
  "Parceria ou ideia",
] as const;

interface ContactSuccess {
  protocol: string;
  whatsappUrl: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState<ContactSuccess | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2 || contact.trim().length < 6 || message.trim().length < 10) {
      setErrorMsg(
        "Preencha seu nome, um contato válido e um breve resumo antes de enviar."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          topic,
          message: message.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok || !data?.ok) {
        setErrorMsg(
          data?.message ||
            "Preencha seu nome, um contato válido e um breve resumo antes de enviar."
        );
        return;
      }

      setSuccess({
        protocol: String(data.protocol),
        whatsappUrl: String(data.whatsappUrl),
      });
    } catch {
      setErrorMsg(
        "Não foi possível enviar sua mensagem agora. Tente novamente em instantes ou chame direto no WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setName("");
    setContact("");
    setTopic(TOPICS[0]);
    setMessage("");
    setErrorMsg(null);
    setSuccess(null);
  };

  if (success) {
    return (
      <div className="flex flex-col gap-5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] p-6">
        <div className="inline-flex w-fit items-center gap-2 rounded-[4px] bg-[var(--status-ok-bg)] px-3 py-1.5 text-[12px] font-bold text-[var(--status-ok-text)]">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span className="font-mono-tech">
            Mensagem recebida · Protocolo {success.protocol}
          </span>
        </div>

        <div>
          <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
            Tudo certo por aqui.
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Recebi o seu resumo. Se quiser agilizar o atendimento, clique abaixo para abrir a
            conversa direto no WhatsApp com a mensagem pronta.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={success.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] bg-[var(--accent)] px-5 text-[14px] font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            <span>Continuar no WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={resetForm}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Enviar outra mensagem</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] p-5 sm:p-6"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-name"
            className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.04em] text-[var(--text-secondary)]"
          >
            Seu nome
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Como posso te chamar?"
            className="min-h-[44px] w-full rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-[16px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--surface)]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-channel"
            className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.04em] text-[var(--text-secondary)]"
          >
            WhatsApp ou e-mail
          </label>
          <input
            id="contact-channel"
            name="contact"
            type="text"
            required
            value={contact}
            onChange={(event) => setContact(event.target.value)}
            placeholder="(84) 99999-9999 ou voce@empresa.com"
            className="min-h-[44px] w-full rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-[16px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--surface)]"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-topic"
          className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.04em] text-[var(--text-secondary)]"
        >
          Assunto
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          className="min-h-[44px] w-full rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-[16px] text-[var(--text-primary)] focus:border-[var(--accent)] focus:bg-[var(--surface)]"
        >
          {TOPICS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-message"
          className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.04em] text-[var(--text-secondary)]"
        >
          Resumo rápido
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Conte em poucas linhas o que você precisa construir ou melhorar."
          className="w-full rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg)] p-3.5 text-[16px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--surface)]"
        />
      </div>

      {errorMsg && (
        <p
          role="alert"
          className="rounded-[4px] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] px-3.5 py-2.5 text-[14px] font-medium text-[var(--status-error-text)]"
        >
          {errorMsg}
        </p>
      )}

      <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono-tech text-[12px] text-[var(--text-muted)]">
          Retorno direto com protocolo de atendimento
        </span>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[4px] bg-[var(--accent)] px-6 text-[15px] font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Enviando..." : "Enviar mensagem"}
        </button>
      </div>
    </form>
  );
}
