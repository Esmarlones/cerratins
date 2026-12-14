import { siteConfig } from "@/content/site";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 8;

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

function allowedOrigins(): string[] {
  const fromEnv = (process.env.NEXT_PUBLIC_SITE_URL ?? "")
    .replace(/\/$/, "")
    .trim();
  const base = siteConfig.url.replace(/\/$/, "");
  const list = new Set<string>([
    base,
    "https://cerratins.com.br",
    "https://www.cerratins.com.br",
  ]);
  if (fromEnv) list.add(fromEnv);
  if (process.env.NODE_ENV !== "production") {
    list.add("http://localhost:3000");
    list.add("http://127.0.0.1:3000");
  }
  return [...list];
}

function normalizeOrigin(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.origin;
  } catch {
    return null;
  }
}

/** Aceita Origin ou Referer do próprio site; em produção exige um dos dois. */
export function isAllowedContactOrigin(request: Request): boolean {
  const allowed = allowedOrigins();
  const origin = normalizeOrigin(request.headers.get("origin"));
  if (origin && allowed.includes(origin)) return true;

  const referer = normalizeOrigin(request.headers.get("referer"));
  if (referer && allowed.includes(referer)) return true;

  // Sem Origin/Referer: só em desenvolvimento (curl/testes locais)
  if (process.env.NODE_ENV !== "production" && !origin && !referer) {
    return true;
  }

  return false;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return (
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("cf-connecting-ip")?.trim() ||
    "unknown"
  );
}

/** Rate limit em memória (por instância). Reduz abuso casual; Firewall da Vercel cobre o resto. */
export function checkContactRateLimit(ip: string): {
  ok: boolean;
  retryAfterSec?: number;
} {
  const now = Date.now();
  const current = buckets.get(ip);

  if (!current || now >= current.resetAt) {
    buckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true };
  }

  if (current.count >= MAX_REQUESTS) {
    return {
      ok: false,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { ok: true };
}

/** Remove menções perigosas em webhooks Discord. */
export function sanitizeWebhookText(value: string): string {
  return value
    .replace(/@everyone/gi, "@\u200beveryone")
    .replace(/@here/gi, "@\u200bhere")
    .replace(/<@&?\d+>/g, "[menção removida]")
    .slice(0, 1800);
}
