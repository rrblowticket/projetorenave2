import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { CHECKOUT_LINKS, OFFER_PRICES, bonusesIncludedByPlan } from "../lib/offer";

const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
const pricingSource = readFileSync(
  new URL("../components/PricingSection.tsx", import.meta.url),
  "utf8"
);

test("Checkout links have placeholders for all 4 slots without Hotmart or UTM tracking", () => {
  expect(Object.keys(CHECKOUT_LINKS).sort()).toEqual([
    "basic",
    "complete",
    "exitComplete",
    "upsellComplete",
  ]);

  for (const url of Object.values(CHECKOUT_LINKS)) {
    expect(url.startsWith("#INSIRA_LINK_CHECKOUT_")).toBe(true);
    expect(url.toLowerCase()).not.toContain("hotmart");
    expect(url.toLowerCase()).not.toContain("utm_");
  }
});

test("Offer prices match confirmed promotional values", () => {
  expect(OFFER_PRICES.basicCurrent).toBe("R$ 17,90");
  expect(OFFER_PRICES.upsellComplete).toBe("R$ 21,99");
  expect(OFFER_PRICES.completeCurrent).toBe("R$ 27,90");
  expect(OFFER_PRICES.exitComplete).toBe("R$ 19,90");
});

test("index.html contains zero pixel or UTM tracking scripts", () => {
  expect(html).not.toMatch(/utm-script|pixel\.js|utmify|rrbfyutm/i);
});

test("PricingSection obeys bonusesIncludedByPlan and uses distinct mockups per plan", () => {
  expect(bonusesIncludedByPlan.basic).toBe(false);
  expect(bonusesIncludedByPlan.complete).toBe(true);
  expect(pricingSource).toContain("bonusesIncludedByPlan.basic");
  expect(pricingSource).toContain("bonusesIncludedByPlan.complete");
  expect(pricingSource).toContain("src={principal.url}");
  expect(pricingSource).toContain("src={composition.url}");
});
