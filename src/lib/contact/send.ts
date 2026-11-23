import type { ContactInput } from "@/lib/contact/schema";
import type {
  ContactProvider,
  ContactResult,
  ContactSendOptions,
} from "@/lib/contact/types";

/**
 * Adapter de envio de contato.
 * CONTACT_PROVIDER: console | formsubmit | resend | web3forms
 * Opcional: NOTIFY_WEBHOOK_URL (Discord/Slack/Make) dispara alerta após envio ok.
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
  async send(payload, _options) {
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
      options?.origin ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000"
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
          _captcha: "false",
          _replyto: payload.email,
        }),
      },
    );

    const result = (await response.json()) as {
      success?: string | boolean;
      message?: string;
    };

    const message = (result.message ?? "").toLowerCase();
    const needsActivation =
      message.includes("activation") || message.includes("activate form");

    // 1º envio: FormSubmit pede ativação por e-mail — trata como ok
    if (needsActivation) {
      console.info("[contact:formsubmit] ativação enviada para", to);
      return { ok: true };
    }

    const failed =
      !response.ok ||
      result.success === false ||
      result.success === "false";

    if (failed) {
      console.error("[contact:formsubmit]", result);
      return { ok: false, error: "Falha ao enviar a notificação." };
    }

    return { ok: true };
  },
};

/** https://web3forms.com — chave grátis, e-mail de notificação no painel */
const web3formsProvider: ContactProvider = {
  async send(payload, _options) {
    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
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

    const result = (await response.json()) as { success?: boolean; message?: string };
    if (!response.ok || !result.success) {
      console.error("[contact:web3forms]", result);
      return { ok: false, error: "Falha ao enviar a notificação." };
    }

    return { ok: true };
  },
};

async function notifyWebhook(payload: ContactInput) {
  const url = process.env.NOTIFY_WEBHOOK_URL;
  if (!url) return;

  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: [
          "**Novo contato — Cerratins**",
          `**Nome:** ${payload.name}`,
          `**E-mail:** ${payload.email}`,
          `**Telefone:** ${payload.phone || "—"}`,
          `**Assunto:** ${payload.subject}`,
          "",
          payload.message,
        ].join("\n"),
        embeds: [
          {
            title: payload.subject,
            description: payload.message.slice(0, 1800),
            color: 0xff9f0a,
            fields: [
              { name: "Nome", value: payload.name, inline: true },
              { name: "E-mail", value: payload.email, inline: true },
              {
                name: "Telefone",
                value: payload.phone || "—",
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

function getProvider(): ContactProvider {
  const name = (process.env.CONTACT_PROVIDER ?? "console").toLowerCase();
  if (name === "formsubmit") return formsubmitProvider;
  if (name === "resend") return resendProvider;
  if (name === "web3forms") return web3formsProvider;
  return consoleProvider;
}

export async function sendContactMessage(
  payload: ContactInput,
  options?: ContactSendOptions,
): Promise<ContactResult> {
  try {
    const result = await getProvider().send(payload, options);
    if (result.ok) {
      await notifyWebhook(payload);
    }
    return result;
  } catch {
    return { ok: false, error: "Erro inesperado ao enviar a mensagem." };
  }
}
