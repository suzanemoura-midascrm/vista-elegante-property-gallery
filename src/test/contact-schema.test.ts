import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const validContact = {
  name: "Suzane Moura",
  email: "suzane@example.com",
  phone: "(21) 99999-9999",
  message: "Gostaria de receber mais informações sobre este imóvel.",
  contactPreferences: ["WhatsApp"],
};

describe("contactSchema", () => {
  it("accepts a complete enquiry with a preferred contact method", () => {
    expect(contactSchema.safeParse(validContact).success).toBe(true);
  });

  it("requires at least one contact method", () => {
    const result = contactSchema.safeParse({ ...validContact, contactPreferences: [] });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe("Escolha pelo menos uma forma de contato.");
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...validContact, email: "invalido" }).success).toBe(false);
  });
});
