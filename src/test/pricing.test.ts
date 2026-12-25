import { describe, expect, it } from "vitest";

import { getPackageOffers, getPricing, periodLabel } from "@/config/pricing";

// Simulated instants; noon Jakarta time unless a boundary is being checked.
const at = (iso: string) => new Date(iso);
const prices = (date: Date) => getPackageOffers(date).map((offer) => offer.price);
const previous = (date: Date) => getPackageOffers(date).map((offer) => offer.previousPrice);

describe("pricing schedule", () => {
  it("uses period 1 prices in February", () => {
    const date = at("2027-02-15T05:00:00Z");
    expect(getPricing(date).current.id).toBe("jan-apr");
    expect(prices(date)).toEqual(["Rp599.000", "Rp1.499.000", "Rp1.699.000"]);
  });

  it("uses period 2 prices in July and compares with January–April of the same year", () => {
    const date = at("2027-07-15T05:00:00Z");
    expect(getPricing(date).current.id).toBe("may-sep");
    expect(prices(date)).toEqual(["Rp629.000", "Rp1.740.000", "Rp1.799.000"]);
    expect(previous(date)).toEqual(["Rp599.000", "Rp1.499.000", "Rp1.699.000"]);
    expect(periodLabel(getPricing(date).previous)).toBe("Januari–April 2027");
  });

  it("uses period 3 prices in November and compares with May–September of the same year", () => {
    const date = at("2027-11-15T05:00:00Z");
    expect(getPricing(date).current.id).toBe("oct-dec");
    expect(prices(date)).toEqual(["Rp429.000", "Rp1.100.000", "Rp1.499.000"]);
    expect(previous(date)).toEqual(["Rp629.000", "Rp1.740.000", "Rp1.799.000"]);
    expect(periodLabel(getPricing(date).previous)).toBe("Mei–September 2027");
  });

  it("compares January with October–December of the previous year", () => {
    const date = at("2028-01-10T05:00:00Z");
    const { current, previous: before } = getPricing(date);
    expect(periodLabel(current)).toBe("Januari–April 2028");
    expect(periodLabel(before)).toBe("Oktober–Desember 2027");
    expect(previous(date)).toEqual(["Rp429.000", "Rp1.100.000", "Rp1.499.000"]);
  });

  it("switches period by Jakarta time, not UTC", () => {
    // 30 April 17:30 UTC is already 1 May 00:30 in Jakarta.
    expect(getPricing(at("2027-04-30T17:30:00Z")).current.id).toBe("may-sep");
    expect(getPricing(at("2027-04-30T16:30:00Z")).current.id).toBe("jan-apr");
    // 31 December 17:30 UTC is already 1 January of the next year in Jakarta.
    const newYear = getPricing(at("2027-12-31T17:30:00Z"));
    expect(periodLabel(newYear.current)).toBe("Januari–April 2028");
    expect(periodLabel(newYear.previous)).toBe("Oktober–Desember 2027");
  });

  it("sends the selected package and the shown price to the existing WhatsApp number", () => {
    const offers = getPackageOffers(at("2027-11-15T05:00:00Z"));
    const sent = offers.map((offer) => {
      const url = new URL(offer.orderHref ?? "");
      expect(`${url.origin}${url.pathname}`).toBe("https://wa.me/6287797890306");
      return url.searchParams.get("text");
    });
    expect(sent).toEqual([
      "Halo KrafNifo, saya ingin memesan paket Starter Plan — Landing Page dengan harga Rp429.000 (periode Oktober–Desember 2027).",
      "Halo KrafNifo, saya ingin memesan paket Creator Plan — Company Profile dengan harga Rp1.100.000 (periode Oktober–Desember 2027).",
      "Halo KrafNifo, saya ingin memesan paket Enterprise Plan — E-Commerce dengan harga Rp1.499.000 (periode Oktober–Desember 2027).",
    ]);
  });
});
