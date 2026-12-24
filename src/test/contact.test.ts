import { describe, expect, it } from "vitest";

import { buildContactUrl, contactSchema } from "@/lib/contact";

const valid = { name: "Test Customer", email: "test@example.com", description: "A website for my coffee & bakery shop" };

describe("contact form rules", () => {
  it("accepts only full name, email and project description", () => {
    expect(Object.keys(contactSchema.shape)).toEqual(["name", "email", "description"]);
  });
  for (const field of ["name", "email", "description"] as const)
    it(`requires ${field}`, () => {
      expect(contactSchema.safeParse({ ...valid, [field]: " " }).success).toBe(false);
    });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("opens the existing WhatsApp number with every detail", () => {
    const url = new URL(buildContactUrl(valid, "id"));
    expect(url.origin + url.pathname).toBe("https://wa.me/6287797890306");
    const message = url.searchParams.get("text");
    for (const value of Object.values(valid)) expect(message).toContain(value);
  });
});
