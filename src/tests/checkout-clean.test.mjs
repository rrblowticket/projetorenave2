import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import {
  CHECKOUT_LINKS,
  OFFER_PRICES,
  bonusesIncludedByPlan,
  isExternalCheckoutUrl,
} from "../lib/offer";

const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
const pricingSource = readFileSync(
  new URL("../components/PricingSection.tsx", import.meta.url),
  "utf8"
);

test("Checkout links map exact Hotmart URLs for 27,90 / 47,90 / 67,90 / 37,90 without UTM tracking", () => {
  expect(Object.keys(CHECKOUT_LINKS).sort()).toEqual([
    "basic",
    "complete",
    "exitComplete",
    "upsellComplete",
  ]);

  expect(CHECKOUT_LINKS.basic).toBe(
    "https://pay.hotmart.com/S108526083Y?off=5x2viw2u&checkoutMode=10"
  );
  expect(CHECKOUT_LINKS.complete).toBe(
    "https://pay.hotmart.com/S108526083Y?off=s8bkfw2d&checkoutMode=10"
  );
  expect(CHECKOUT_LINKS.upsellComplete).toBe(
    "https://pay.hotmart.com/S108526083Y?off=jtaaofwy&checkoutMode=10"
  );
  expect(CHECKOUT_LINKS.exitComplete).toBe(
    "https://pay.hotmart.com/S108526083Y?off=mdnigxbl&checkoutMode=10"
  );

  expect(isExternalCheckoutUrl(CHECKOUT_LINKS.basic)).toBe(true);
  expect(isExternalCheckoutUrl(CHECKOUT_LINKS.complete)).toBe(true);
  expect(isExternalCheckoutUrl(CHECKOUT_LINKS.upsellComplete)).toBe(true);
  expect(isExternalCheckoutUrl(CHECKOUT_LINKS.exitComplete)).toBe(true);

  for (const url of Object.values(CHECKOUT_LINKS)) {
    expect(url.toLowerCase()).not.toContain("utm_");
  }
});

test("Offer prices match confirmed promotional values", () => {
  expect(OFFER_PRICES.basicCurrent).toBe("R$ 27,90");
  expect(OFFER_PRICES.upsellComplete).toBe("R$ 47,90");
  expect(OFFER_PRICES.completeCurrent).toBe("R$ 67,90");
  expect(OFFER_PRICES.exitComplete).toBe("R$ 37,90");
});

test("index.html loads the approved UTMify pixel and UTM script exactly once", () => {
  expect(html).toContain('window.pixelId = "6afe52f4a3e55ba41f82c1ea"');
  expect(html.split('src="https://cdn.utmify.com.br/scripts/pixel/pixel.js"').length - 1).toBe(1);
  expect(html.split('src="https://cdn.utmify.com.br/scripts/utms/latest.js"').length - 1).toBe(1);
  expect(html).toContain("data-utmify-prevent-subids");
  expect(html).not.toMatch(/rrbfyutm\.vercel\.app|64b0f992-cf97-4583-ba8e-5ab6c34366bf/i);
});

test("PricingSection obeys bonusesIncludedByPlan and uses distinct mockups per plan", () => {
  expect(bonusesIncludedByPlan.basic).toBe(false);
  expect(bonusesIncludedByPlan.complete).toBe(true);
  expect(pricingSource).toContain("bonusesIncludedByPlan.basic");
  expect(pricingSource).toContain("bonusesIncludedByPlan.complete");
  expect(pricingSource).toContain("src={principal.url}");
  expect(pricingSource).toContain("src={composition.url}");
});
