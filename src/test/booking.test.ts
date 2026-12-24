import { describe, expect, it } from "vitest";
import { bookingSchema, prepareBooking } from "@/lib/booking";
import { getPackageOffers } from "@/config/pricing";
const now = new Date("2027-11-15T05:00:00Z");
const valid = { name: "Test Customer", email: "test@example.com", phone: "+6281234567890", description: "A website for coffee & bakery products", packageId: "starter" as const, language: "en" as const, displayedPrice: "Rp429.000" };
describe("booking rules", () => {
  for (const field of ["name", "email", "phone", "description"] as const) it(`requires ${field}`, () => { expect(bookingSchema.safeParse({ ...valid, [field]: " " }).success).toBe(false); });
  it("rejects invalid email", () => { expect(bookingSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false); });
  it("rejects invalid phone digits", () => { expect(bookingSchema.safeParse({ ...valid, phone: "123abc456" }).success).toBe(false); });
  it("limits all field lengths", () => { for (const [field, length] of [["name", 101], ["email", 256], ["phone", 31], ["description", 2001]] as const) expect(bookingSchema.safeParse({ ...valid, [field]: "a".repeat(length) }).success).toBe(false); });
  it("uses the existing WhatsApp and includes every validated detail", () => {
    const result = prepareBooking(valid, now); expect(result.status).toBe("ready");
    if (result.status !== "ready") throw new Error("Expected link");
    const url = new URL(result.url); expect(url.origin + url.pathname).toBe("https://wa.me/6287797890306");
    const message = url.searchParams.get("text"); for (const value of [valid.name, valid.email, valid.phone, valid.description, "Starter — Landing Page", valid.displayedPrice]) expect(message).toContain(value);
  });
  it("matches every package price in both languages", () => {
    for (const language of ["id", "en"] as const) for (const offer of getPackageOffers(now, language)) {
      const result = prepareBooking({ ...valid, language, packageId: offer.id, displayedPrice: offer.price }, now);
      expect(result.status).toBe("ready"); if (result.status === "ready") expect(new URL(result.url).searchParams.get("text")).toContain(offer.price);
    }
  });
  it("never accepts stale or tampered prices", () => { expect(prepareBooking({ ...valid, displayedPrice: "Rp599.000" }, now)).toEqual({ status: "price-changed", price: "Rp429.000" }); });
  it("rechecks the Jakarta period on submission", () => { expect(prepareBooking({ ...valid, displayedPrice: "Rp599.000" }, new Date("2027-04-30T17:30:00Z"))).toEqual({ status: "price-changed", price: "Rp629.000" }); });
});
