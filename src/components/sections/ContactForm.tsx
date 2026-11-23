"use client";

import { useState, type FormEvent } from "react";
import { contactContent } from "@/content/contact";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

type FieldErrors = Record<string, string[] | undefined>;

export function ContactForm() {
  const { form } = contactContent;
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setFieldErrors({});
    setSuccess(false);

    const data = new FormData(event.currentTarget);
    const payload = Object.fromEntries(data.entries());

    try {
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

      if (!response.ok || !result.ok) {
        setFieldErrors(result.fieldErrors ?? {});
        setError(result.error ?? form.errorText);
        return;
      }

      setSuccess(true);
      event.currentTarget.reset();
    } catch {
      setError(form.errorText);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      {/* Honeypot */}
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
        />
        <Input
          name="email"
          type="email"
          label={form.emailLabel}
          placeholder={form.emailPlaceholder}
          autoComplete="email"
          required
          error={fieldErrors.email?.[0]}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          name="phone"
          type="tel"
          label={form.phoneLabel}
          placeholder={form.phonePlaceholder}
          autoComplete="tel"
          error={fieldErrors.phone?.[0]}
        />
        <Input
          name="subject"
          label={form.subjectLabel}
          placeholder={form.subjectPlaceholder}
          required
          error={fieldErrors.subject?.[0]}
        />
      </div>

      <Textarea
        name="message"
        label={form.messageLabel}
        placeholder={form.messagePlaceholder}
        required
        error={fieldErrors.message?.[0]}
      />

      {error ? (
        <p className="text-sm text-terracota" role="alert">
          {error}
        </p>
      ) : null}

      {success ? (
        <div
          className="rounded-xl border border-ouro/40 bg-ouro/10 px-4 py-3 text-sm"
          role="status"
        >
          <p className="font-medium">{form.successTitle}</p>
          <p className="mt-1 text-muted-foreground">{form.successText}</p>
        </div>
      ) : null}

      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Enviando…" : form.submitLabel}
      </Button>
    </form>
  );
}
