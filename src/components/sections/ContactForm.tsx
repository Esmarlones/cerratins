"use client";

import { useMemo, useState, type FormEvent } from "react";
import { contactContent } from "@/content/contact";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { getWhatsAppUrl } from "@/lib/utils";

type FieldErrors = Record<string, string[] | undefined>;

type Draft = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

function buildWhatsAppFromDraft(draft: Draft) {
  const body = [
    `Olá! Vim pelo site da Cerratins.`,
    draft.name ? `Nome: ${draft.name}` : null,
    draft.email ? `E-mail: ${draft.email}` : null,
    draft.phone ? `Telefone: ${draft.phone}` : null,
    draft.subject ? `Assunto: ${draft.subject}` : null,
    "",
    draft.message || siteConfig.whatsapp.defaultMessage,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return getWhatsAppUrl(siteConfig.whatsapp.number, body);
}

function validateDraft(draft: Draft): FieldErrors {
  const errors: FieldErrors = {};
  if (draft.name.trim().length < 2) errors.name = ["Informe seu nome"];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
    errors.email = ["E-mail inválido"];
  }
  const digits = draft.phone.replace(/\D/g, "");
  if (draft.phone.trim() && digits.length < 8) {
    errors.phone = ["Informe um telefone válido"];
  }
  if (draft.subject.trim().length < 3) errors.subject = ["Informe o assunto"];
  if (draft.message.trim().length < 10) {
    errors.message = ["Conte um pouco mais na mensagem"];
  }
  return errors;
}

async function submitWeb3Forms(draft: Draft, company: string) {
  // Honeypot
  if (company) return { ok: true as const };

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: web3formsKey,
      subject: `[Site Cerratins] ${draft.subject}`,
      name: draft.name,
      email: draft.email,
      phone: draft.phone || undefined,
      message: [
        `Nome: ${draft.name}`,
        `E-mail: ${draft.email}`,
        `Telefone: ${draft.phone || "—"}`,
        `Assunto: ${draft.subject}`,
        "",
        draft.message,
      ].join("\n"),
      replyto: draft.email,
      from_name: draft.name,
    }),
  });

  const result = (await response.json().catch(() => null)) as {
    success?: boolean;
    message?: string;
  } | null;

  if (!response.ok || !result?.success) {
    return {
      ok: false as const,
      error: result?.message || contactContent.form.errorText,
    };
  }

  return { ok: true as const };
}

async function submitViaApi(payload: Record<string, FormDataEntryValue>) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = (await response.json()) as {
    ok: boolean;
    error?: string;
    fieldErrors?: FieldErrors;
  };
  return { response, result };
}

export function ContactForm() {
  const { form } = contactContent;
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [draft, setDraft] = useState<Draft>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const whatsappFallbackUrl = useMemo(
    () => buildWhatsAppFromDraft(draft),
    [draft],
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setFieldErrors({});
    setSuccess(false);

    const formEl = event.currentTarget;
    const data = new FormData(formEl);
    const payload = Object.fromEntries(data.entries());
    const nextDraft: Draft = {
      name: String(payload.name ?? ""),
      email: String(payload.email ?? ""),
      phone: String(payload.phone ?? ""),
      subject: String(payload.subject ?? ""),
      message: String(payload.message ?? ""),
    };
    setDraft(nextDraft);

    const localErrors = validateDraft(nextDraft);
    if (Object.keys(localErrors).length) {
      setFieldErrors(localErrors);
      setError("Verifique os campos destacados.");
      setPending(false);
      return;
    }

    try {
      if (web3formsKey) {
        const result = await submitWeb3Forms(
          nextDraft,
          String(payload.company ?? ""),
        );
        if (!result.ok) {
          setError(result.error);
          return;
        }
      } else {
        const { response, result } = await submitViaApi(payload);
        if (!response.ok || !result.ok) {
          setFieldErrors(result.fieldErrors ?? {});
          setError(result.error ?? form.errorText);
          return;
        }
      }

      setSuccess(true);
      formEl.reset();
      setDraft({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch {
      setError(form.errorText);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          name="name"
          label={form.nameLabel}
          placeholder={form.namePlaceholder}
          autoComplete="name"
          required
          error={fieldErrors.name?.[0]}
          onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
        />
        <Input
          name="email"
          type="email"
          label={form.emailLabel}
          placeholder={form.emailPlaceholder}
          autoComplete="email"
          required
          error={fieldErrors.email?.[0]}
          onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          name="phone"
          type="tel"
          label={form.phoneLabel}
          placeholder={form.phonePlaceholder}
          autoComplete="tel"
          inputMode="tel"
          error={fieldErrors.phone?.[0]}
          onChange={(e) => setDraft((d) => ({ ...d, phone: e.target.value }))}
        />
        <Input
          name="subject"
          label={form.subjectLabel}
          placeholder={form.subjectPlaceholder}
          required
          error={fieldErrors.subject?.[0]}
          onChange={(e) => setDraft((d) => ({ ...d, subject: e.target.value }))}
        />
      </div>

      <Textarea
        name="message"
        label={form.messageLabel}
        placeholder={form.messagePlaceholder}
        required
        error={fieldErrors.message?.[0]}
        onChange={(e) => setDraft((d) => ({ ...d, message: e.target.value }))}
      />

      {error ? (
        <div className="space-y-3" role="alert">
          <p className="text-sm text-terracota">{error}</p>
          <Button
            href={whatsappFallbackUrl}
            external
            variant="secondary"
            size="md"
            className="w-full sm:w-auto"
          >
            {form.whatsappFallbackLabel}
          </Button>
        </div>
      ) : null}

      {success ? (
        <div
          className="rounded-md border border-dourado/40 bg-dourado/10 px-4 py-3 text-sm"
          role="status"
        >
          <p className="font-medium text-foreground">{form.successTitle}</p>
          <p className="mt-1 text-nevoa">{form.successText}</p>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={pending}
          className="w-full sm:w-auto"
        >
          {pending ? form.pendingLabel : form.submitLabel}
        </Button>
        <a
          href={whatsappFallbackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-center text-sm text-nevoa underline-offset-4 transition-colors hover:text-dourado hover:underline sm:text-left"
        >
          {form.whatsappAltLabel}
        </a>
      </div>
    </form>
  );
}
