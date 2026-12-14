import { z } from "zod";

const optionalText = z.preprocess(
  (value) => (value == null ? "" : String(value)),
  z.string(),
);

export const contactSchema = z.object({
  name: optionalText.pipe(
    z.string().trim().min(2, "Informe seu nome").max(120, "Nome muito longo"),
  ),
  email: optionalText.pipe(
    z
      .string()
      .trim()
      .email("E-mail inválido")
      .max(160, "E-mail muito longo"),
  ),
  phone: optionalText.pipe(
    z
      .string()
      .trim()
      .max(30, "Telefone muito longo")
      .refine((value) => value === "" || value.replace(/\D/g, "").length >= 8, {
        message: "Informe um telefone válido",
      }),
  ),
  subject: optionalText.pipe(
    z
      .string()
      .trim()
      .min(3, "Informe o assunto")
      .max(160, "Assunto muito longo"),
  ),
  message: optionalText.pipe(
    z
      .string()
      .trim()
      .min(10, "Conte um pouco mais na mensagem")
      .max(4000, "Mensagem muito longa"),
  ),
  /** Honeypot anti-spam — deve permanecer vazio */
  company: optionalText.pipe(z.string().max(120)),
});

export type ContactInput = z.infer<typeof contactSchema>;
