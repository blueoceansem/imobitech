import { z } from "zod";

// Options shown in the demo form; the stored value is the label itself.
export const ROLE_OPTIONS = [
  "Dono/sócio",
  "Gerente financeiro",
  "Gerente comercial",
  "Secretária de comissões",
] as const;

export const BROKER_COUNT_OPTIONS = ["Até 4", "5 a 10", "11 a 30", "Mais de 30"] as const;

export const demoRequestSchema = z.object({
  fullName: z.string().trim().min(3, "Informe seu nome completo").max(120, "Nome muito longo"),
  whatsapp: z
    .string()
    .transform((value) => value.replace(/\D/g, ""))
    .pipe(z.string().regex(/^[1-9]\d(9\d{8}|[2-5]\d{7})$/, "Informe o WhatsApp com DDD")),
  email: z.string().trim().toLowerCase().email("Informe um e-mail válido").max(160),
  agencyName: z.string().trim().min(2, "Informe o nome da imobiliária").max(160),
  role: z.enum(ROLE_OPTIONS, "Selecione o cargo"),
  brokerCount: z.enum(BROKER_COUNT_OPTIONS, "Selecione uma opção"),
  currentProcess: z.string().trim().max(1000, "Use até 1000 caracteres").optional(),
  // Hidden field: a person leaves it empty, a bot fills it.
  trap: z.string().max(200).optional(),
});

export type DemoRequestInput = z.input<typeof demoRequestSchema>;
