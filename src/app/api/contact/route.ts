import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact/schema";
import { sendContactMessage } from "@/lib/contact/send";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      console.warn("[contact:validation]", parsed.error.flatten().fieldErrors);
      return NextResponse.json(
        {
          ok: false,
          error: "Verifique os campos destacados.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    // Honeypot preenchido = bot
    if (parsed.data.company) {
      return NextResponse.json({ ok: true });
    }

    const origin =
      request.headers.get("origin") ??
      request.headers.get("referer")?.replace(/\/$/, "") ??
      undefined;

    const result = await sendContactMessage(parsed.data, { origin });

    if (!result.ok) {
      return NextResponse.json(result, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Não foi possível processar o envio." },
      { status: 500 },
    );
  }
}
