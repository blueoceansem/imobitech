import { describe, expect, it } from "vitest";

import { demoRequestSchema } from "@/lib/demo-schema";

const valid = {
  fullName: "Maria Souza",
  whatsapp: "(62) 99999-1234",
  email: "maria@imobiliaria.com.br",
  agencyName: "Imobiliária Souza",
  role: "Dono/sócio",
  brokerCount: "5 a 10",
};

describe("demo request rules", () => {
  it("accepts a complete request without the optional answer", () => {
    const parsed = demoRequestSchema.parse(valid);
    expect(parsed.whatsapp).toBe("62999991234");
    expect(parsed.currentProcess).toBeUndefined();
  });

  it("rejects a WhatsApp number without DDD", () => {
    expect(demoRequestSchema.safeParse({ ...valid, whatsapp: "99999-1234" }).success).toBe(false);
  });

  it("rejects a role or team size outside the listed options", () => {
    expect(demoRequestSchema.safeParse({ ...valid, role: "Estagiário" }).success).toBe(false);
    expect(demoRequestSchema.safeParse({ ...valid, brokerCount: "100" }).success).toBe(false);
  });
});
