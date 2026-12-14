import type { ContactInput } from "@/lib/contact/schema";
import { sanitizeWebhookText } from "@/lib/contact/security";
import type {
  ContactProvider,
  ContactResult,
  ContactSendOptions,
} from "@/lib/contact/types";

/**
 * Adapter de envio de contato.
 * CONTACT_PROVIDER: auto | console | formsubmit | resend | web3forms
 * Em `auto`, tenta provedores configurados nesta ordem: web3forms → resend → formsubmit.
 */

function formatText(payload: ContactInput) {
  return [
    `Nome: ${payload.name}`,
    `E-mail: ${payload.email}`,
    `Telefone: ${payload.phone || "—"}`,
    `Assunto: ${payload.subject}`,
    "",
    payload.message,
  ].join("\n");
}

function formatHtml(payload: ContactInput) {
  const rows = [
    ["Nome", payload.name],
    ["E-mail", payload.email],
    ["Telefone", payload.phone || "—"],
    ["Assunto", payload.subject],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#4d6b63;vertical-align:top">${label}</td><td style="padding:6px 0;color:#14352f"><strong>${escapeHtml(value)}</strong></td></tr>`,
    )
    .join("");

  return `
    <div style="font-family:system-ui,sans-serif;max-width:560px;line-height:1.5;color:#14352f">
      <p style="margin:0 0 16px;font-size:14px;color:#4d6b63">Novo contato pelo site Cerratins</p>
      <table style="border-collapse:collapse;width:100%">${rows}</table>
      <div style="margin-top:20px;padding:16px;border-radius:12px;background:#fff8ee;border:1px solid #e8dcc8">
        <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#4d6b63">Mensagem</p>
        <p style="margin:0;white-space:pre-wrap">${escapeHtml(payload.message)}</p>
      </div>
    </div>
  `;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function parseJsonSafe(response: Response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

const consoleProvider: ContactProvider = {
  async send(payload) {
    console.info("[contact]", {
      at: new Date().toISOString(),
      ...payload,
    });
    return { ok: true };
  },
};

const resendProvider: ContactProvider = {
  async send(payload) {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !to || !from) {
      return {
        ok: false,
        error:
          "Provedor Resend não configurado. Verifique RESEND_API_KEY, CONTACT_TO_EMAIL e CONTACT_FROM_EMAIL.",
      };
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email,
        subject: `[Site Cerratins] ${payload.subject}`,
        text: formatText(payload),
        html: formatHtml(payload),
      }),
    });

    if (!response.ok) {
      console.error("[contact:resend]", await response.text());
      return { ok: false, error: "Falha ao enviar pelo Resend." };
    }

    return { ok: true };
  },
};

/** https://formsubmit.co — só precisa do CONTACT_TO_EMAIL (ativa no 1º envio) */
const formsubmitProvider: ContactProvider = {
  async send(payload, options) {
    const to = process.env.CONTACT_TO_EMAIL;
    if (!to) {
      return { ok: false, error: "CONTACT_TO_EMAIL não configurado." };
    }

    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://cerratins.com.br"
    ).replace(/\/$/, "");

    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(to)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: siteUrl,
          Referer: `${siteUrl}/`,
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          phone: payload.phone || "—",
          subject: payload.subject,
          message: payload.message,
          _subject: `[Site Cerratins] ${payload.subject}`,
          _template: "table",
          _replyto: payload.email,
        }),
      },
    );

    const result = (await parseJsonSafe(response)) as {
      success?: string | boolean;
      message?: string;
      status?: number;
      title?: string;
    } | null;

    // Cloudflare / outage do FormSubmit
    if (!response.ok && (response.status >= 500 || result?.status === 521)) {
      console.error("[contact:formsubmit:outage]", result ?? response.status);
      return {
        ok: false,
        error: "Serviço de e-mail temporariamente indisponível.",
      };
    }

    const message = (result?.message ?? "").toLowerCase();
    const needsActivation =
      message.includes("activation") || message.includes("activate form");

    if (needsActivation) {
      console.info("[contact:formsubmit] ativação enviada para", to);
      return { ok: true };
    }

    const failed =
      !response.ok ||
      result?.success === false ||
      result?.success === "false";

    if (failed) {
      console.error("[contact:formsubmit]", result);
      return { ok: false, error: "Falha ao enviar a notificação." };
    }

    return { ok: true };
  },
};

/** https://web3forms.com — chave grátis, e-mail de notificação no painel */
const web3formsProvider: ContactProvider = {
  async send(payload) {
    const accessKey =
      process.env.WEB3FORMS_ACCESS_KEY ||
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      return {
        ok: false,
        error: "WEB3FORMS_ACCESS_KEY não configurada.",
      };
    }

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `[Site Cerratins] ${payload.subject}`,
        from_name: payload.name,
        email: payload.email,
        phone: payload.phone || undefined,
        message: formatText(payload),
        replyto: payload.email,
      }),
    });

    const result = (await parseJsonSafe(response)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (!response.ok || !result?.success) {
      console.error("[contact:web3forms]", result);
      return { ok: false, error: "Falha ao enviar a notificação." };
    }

    return { ok: true };
  },
};

async function notifyWebhook(payload: ContactInput) {
  const url = process.env.NOTIFY_WEBHOOK_URL;
  if (!url) return;

  const name = sanitizeWebhookText(payload.name);
  const email = sanitizeWebhookText(payload.email);
  const phone = sanitizeWebhookText(payload.phone || "—");
  const subject = sanitizeWebhookText(payload.subject);
  const message = sanitizeWebhookText(payload.message);

  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        allowed_mentions: { parse: [] },
        content: [
          "**Novo contato: Cerratins**",
          `**Nome:** ${name}`,
          `**E-mail:** ${email}`,
          `**Telefone:** ${phone}`,
          `**Assunto:** ${subject}`,
          "",
          message,
        ].join("\n"),
        embeds: [
          {
            title: subject.slice(0, 250),
            description: message,
            color: 0xff9f0a,
            fields: [
              { name: "Nome", value: name.slice(0, 1024), inline: true },
              { name: "E-mail", value: email.slice(0, 1024), inline: true },
              {
                name: "Telefone",
                value: phone.slice(0, 1024),
                inline: true,
              },
            ],
          },
        ],
      }),
    });
  } catch (error) {
    console.error("[contact:webhook]", error);
  }
}

function isConfigured(name: string) {
  if (name === "console") return true;
  if (name === "formsubmit") return Boolean(process.env.CONTACT_TO_EMAIL);
  if (name === "web3forms") {
    return Boolean(
      process.env.WEB3FORMS_ACCESS_KEY ||
        process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
    );
  }
  if (name === "resend") {
    return Boolean(
      process.env.RESEND_API_KEY &&
        process.env.CONTACT_TO_EMAIL &&
        process.env.CONTACT_FROM_EMAIL,
    );
  }
  return false;
}

function providerByName(name: string): ContactProvider | null {
  if (name === "formsubmit") return formsubmitProvider;
  if (name === "resend") return resendProvider;
  if (name === "web3forms") return web3formsProvider;
  if (name === "console") return consoleProvider;
  return null;
}

function resolveProviderChain(): { name: string; provider: ContactProvider }[] {
  const raw = (process.env.CONTACT_PROVIDER ?? "auto").toLowerCase().trim();

  if (raw === "auto") {
    const order = ["web3forms", "resend", "formsubmit"] as const;
    const chain: { name: string; provider: ContactProvider }[] = order
      .filter(isConfigured)
      .map((name) => ({ name, provider: providerByName(name)! }));
    // Em dev, console como último recurso para não bloquear o formulário
    if (process.env.NODE_ENV !== "production") {
      chain.push({ name: "console", provider: consoleProvider });
    }
    return chain;
  }

  // Lista explícita: formsubmit,web3forms
  if (raw.includes(",")) {
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .filter(isConfigured)
      .map((name) => ({ name, provider: providerByName(name)! }))
      .filter((p) => p.provider);
  }

  const single = providerByName(raw);
  if (single && isConfigured(raw)) {
    return [{ name: raw, provider: single }];
  }

  // Sem provedor válido: console em desenvolvimento; erro em produção
  if (process.env.NODE_ENV !== "production") {
    console.warn(
      "[contact] Nenhum provedor configurado — usando console em desenvolvimento.",
    );
    return [{ name: "console", provider: consoleProvider }];
  }

  return [];
}

export async function sendContactMessage(
  payload: ContactInput,
  options?: ContactSendOptions,
): Promise<ContactResult> {
  try {
    const chain = resolveProviderChain();
    if (!chain.length) {
      return {
        ok: false,
        error:
          "Envio de e-mail não configurado. Defina CONTACT_PROVIDER e as chaves do provedor.",
      };
    }

    let lastError = "Falha ao enviar a notificação.";

    for (const { name, provider } of chain) {
      const result = await provider.send(payload, options);
      if (result.ok) {
        if (name !== "console") {
          console.info(`[contact] enviado via ${name}`);
        }
        await notifyWebhook(payload);
        return result;
      }
      lastError = result.error;
      console.warn(`[contact:${name}] falhou —`, result.error);
    }

    return { ok: false, error: lastError };
  } catch {
    return { ok: false, error: "Erro inesperado ao enviar a mensagem." };
  }
}
