import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "@/lib/contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name: data.name,
      email: data.email,
      phone: data.phone,
      message: data.message,
      contact_preferences: data.contactPreferences,
      property_name: "Cobertura Viver Midas — Copacabana",
    });

    if (error) {
      return {
        ok: false as const,
        message: "Não foi possível enviar agora. Tente novamente ou fale conosco pelo WhatsApp.",
      };
    }

    if (data.trap) return { ok: true as const };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "Novo pedido de contato: Cobertura Viver Midas — Copacabana",
        text: `Nome: ${data.name}\nE-mail: ${data.email}\nTelefone: ${data.phone}\nContato preferido: ${data.contactPreferences.join(", ")}\nImóvel: Cobertura Viver Midas — Copacabana\n\nMensagem:\n${data.message}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `contact-${id}`,
      },
    );

    return { ok: true as const };
  });
