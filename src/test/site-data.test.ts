import { describe, expect, it } from "vitest";

import { portfolioProjects } from "@/config/portfolio";
import { testimonials } from "@/config/testimonials";
import { contactSchema, emailjsConfig, isEmailJsConfigured, sendContactEmail } from "@/lib/emailjs";

describe("portfolio manifest", () => {
  it("has exactly four projects with exactly three slides each", () => {
    expect(portfolioProjects.map((p) => p.name)).toEqual([
      "GetInSkills",
      "Housen",
      "Auretta Restaurant",
      "QYVENTO",
    ]);
    for (const p of portfolioProjects) expect(p.slides).toHaveLength(3);
  });
  it("links to the correct preview URLs", () => {
    expect(portfolioProjects.map((p) => p.url)).toEqual([
      "https://getinskills-onlinecourses.lovable.app/",
      "https://housenproperties.lovable.app/",
      "https://auretta-restaurant.lovable.app/",
      "https://3000-sbx-835f99a2003f997f8e2ed84c62d1fcbb.sandbox.westus2-prod.sspark.ai/",
    ]);
  });
  it("has a real screenshot for every slide", () => {
    for (const p of portfolioProjects) for (const s of p.slides) expect(s.src).toBeTruthy();
  });
  it("never invents images: slides are real files or null", () => {
    for (const p of portfolioProjects)
      for (const s of p.slides) expect(s.src === null || s.src.includes(`slide-`)).toBe(true);
  });
});

describe("testimonials data", () => {
  it("holds no more than twelve verified entries", () => {
    expect(testimonials.length).toBeLessThanOrEqual(12);
  });
});

describe("EmailJS contact", () => {
  const valid = {
    name: "Budi Santoso",
    email: "budi@example.com",
    subject: "Landing Page" as const,
    message: "Saya butuh landing page untuk toko saya.",
  };
  it("validates fields", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, email: "x" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "pendek" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, subject: "" }).success).toBe(false);
  });
  it("does not pretend to send when not configured", async () => {
    expect(isEmailJsConfigured(emailjsConfig)).toBe(false);
    let called = false;
    const result = await sendContactEmail(valid, emailjsConfig, (async () => {
      called = true;
      return new Response("OK");
    }) as typeof fetch);
    expect(result.status).toBe("not-configured");
    expect(called).toBe(false);
  });
  it("sends to EmailJS when configured and reports errors", async () => {
    const cfg = { ...emailjsConfig, serviceId: "s", templateId: "t", publicKey: "k" };
    const ok = await sendContactEmail(
      valid,
      cfg,
      (async () => new Response("OK", { status: 200 })) as typeof fetch,
    );
    expect(ok.status).toBe("sent");
    const bad = await sendContactEmail(
      valid,
      cfg,
      (async () => new Response("no", { status: 400 })) as typeof fetch,
    );
    expect(bad.status).toBe("error");
    const down = await sendContactEmail(valid, cfg, (async () => {
      throw new Error("x");
    }) as typeof fetch);
    expect(down.status).toBe("error");
  });
});
