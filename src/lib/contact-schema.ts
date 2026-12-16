import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome completo.")
    .max(100, "Use no máximo 100 caracteres."),
  email: z
    .string()
    .trim()
    .email("Informe um e-mail válido.")
    .max(160, "Use no máximo 160 caracteres."),
  phone: z
    .string()
    .trim()
    .min(10, "Informe um telefone com DDD.")
    .max(20, "Informe um telefone válido."),
  message: z
    .string()
    .trim()
    .min(10, "Escreva uma mensagem com pelo menos 10 caracteres.")
    .max(2000, "Use no máximo 2.000 caracteres."),
  contactPreferences: z
    .array(z.enum(["E-mail", "Telefone", "WhatsApp"]))
    .min(1, "Escolha pelo menos uma forma de contato."),
  trap: z.string().max(200).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
