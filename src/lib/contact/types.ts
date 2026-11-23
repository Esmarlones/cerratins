import type { ContactInput } from "@/lib/contact/schema";

export type ContactResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

export type ContactSendOptions = {
  /** Origin da página (ajuda FormSubmit em localhost) */
  origin?: string;
};

export type ContactProvider = {
  send: (
    payload: ContactInput,
    options?: ContactSendOptions,
  ) => Promise<ContactResult>;
};
