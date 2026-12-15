import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { demoRequestSchema } from "./demo-schema";

export const submitDemoRequest = createServerFn({ method: "POST" })
  .inputValidator((input) => demoRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const process_ = data.currentProcess ? data.currentProcess : null;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("demo_requests").insert({
      id,
      full_name: data.fullName,
      whatsapp: data.whatsapp,
      email: data.email,
      agency_name: data.agencyName,
      role: data.role,
      broker_count: data.brokerCount,
      current_process: process_,
    });
    if (error) {
      console.error("demo request insert failed", error.message);
      return { ok: false };
    }
    if (data.trap) return { ok: true }; // a bot: stored, not emailed

    await notifyOwner(
      {
        subject: "Novo pedido de demonstração",
        text: [
          `Nome: ${data.fullName}`,
          `WhatsApp: ${data.whatsapp}`,
          `E-mail: ${data.email}`,
          `Imobiliária: ${data.agencyName}`,
          `Cargo: ${data.role}`,
          `Corretores: ${data.brokerCount}`,
          `Repasse hoje: ${process_ ?? "não informado"}`,
        ].join("\n"),
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `demo-${id}` },
    );
    return { ok: true };
  });
