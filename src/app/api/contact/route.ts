import { NextRequest, NextResponse } from "next/server";
import {
  API_SIGNATURE_HEADERS,
  buildContactWhatsAppUrl,
  generateContactProtocol,
  sanitizeText,
} from "@/lib/portfolio-api-data";
import { enforceRateLimit } from "@/lib/rate-limit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  const startedAt = performance.now();
  const limited = enforceRateLimit(request, "portfolio-contact:post", 10, 60_000);
  if (limited) return limited;

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        {
          ok: false,
          error: "INVALID_PAYLOAD",
          message: "Corpo da requisição inválido.",
        },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "INVALID_JSON",
        message: "JSON inválido no corpo da requisição.",
      },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const name = sanitizeText(body.name, 121);
  const rawEmail = sanitizeText(body.email, 160);
  const rawWhatsapp = sanitizeText(body.whatsapp, 40);
  const rawContact = sanitizeText(body.contact, 160);
  const topic =
    sanitizeText(body.topic, 141) || sanitizeText(body.subject, 141) || null;
  const message = sanitizeText(body.message, 2001);

  let email = rawEmail || null;
  let whatsapp = rawWhatsapp || null;

  if (!email && !whatsapp && rawContact) {
    if (rawContact.includes("@")) {
      email = rawContact;
    } else {
      whatsapp = rawContact;
    }
  }

  const details: Record<string, string> = {};

  if (name.length < 2) {
    details.name = "Informe seu nome (mínimo 2 caracteres).";
  } else if (name.length > 120) {
    details.name = "O nome deve ter no máximo 120 caracteres.";
  }

  if (!email && !whatsapp) {
    details.contact = "Informe um e-mail ou WhatsApp válido para retorno.";
  } else {
    if (email && !EMAIL_REGEX.test(email)) {
      details.email = "Formato de e-mail inválido.";
    }
    if (whatsapp) {
      const digits = whatsapp.replace(/\D/g, "");
      if (digits.length < 8 || digits.length > 15) {
        details.whatsapp = "Informe um WhatsApp com DDD (8 a 15 dígitos).";
      }
    }
  }

  if (topic && topic.length > 140) {
    details.topic = "O assunto deve ter no máximo 140 caracteres.";
  }

  if (message.length < 10) {
    details.message = "Escreva uma mensagem com pelo menos 10 caracteres.";
  } else if (message.length > 2000) {
    details.message = "A mensagem deve ter no máximo 2000 caracteres.";
  }

  if (Object.keys(details).length > 0) {
    const latencyMs = Number((performance.now() - startedAt).toFixed(2));
    return NextResponse.json(
      {
        ok: false,
        endpoint: "/api/contact",
        latencyMs,
        error: "VALIDATION_ERROR",
        message: "Verifique os campos destacados antes de enviar.",
        details,
      },
      {
        status: 400,
        headers: {
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
          "X-Response-Time": `${latencyMs}ms`,
        },
      }
    );
  }

  const protocol = generateContactProtocol();
  const timestamp = new Date().toISOString();
  const whatsappUrl = buildContactWhatsAppUrl({
    protocol,
    name,
    email,
    whatsapp,
    topic,
    message,
  });
  const latencyMs = Number((performance.now() - startedAt).toFixed(2));

  return NextResponse.json(
    {
      ok: true,
      endpoint: "/api/contact",
      protocol,
      timestamp,
      latencyMs,
      message:
        "Mensagem validada com sucesso. Se quiser agilizar, continue direto no WhatsApp.",
      whatsappUrl,
      contact: {
        protocol,
        name,
        email,
        whatsapp,
        topic,
        message,
        createdAt: timestamp,
      },
    },
    {
      status: 201,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "X-Response-Time": `${latencyMs}ms`,
        ...API_SIGNATURE_HEADERS,
      },
    }
  );
}