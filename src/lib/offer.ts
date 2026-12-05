export const bonusesIncludedByPlan = {
  basic: false,
  complete: true,
} as const;

/**
 * ============================================================================
 * LINKS DE CHECKOUT — INSIRA SEUS LINKS REAIS AQUI ANTES DE PUBLICAR
 * ============================================================================
 * Substitua cada placeholder abaixo pela URL real do seu checkout.
 * Enquanto permanecer com "#", o botão permanece na página sem abrir aba quebrada.
 */
export const CHECKOUT_LINKS = {
  // Botão "SIM, QUERO SOMENTE O BÁSICO POR R$ 17,90" (dentro do Popup 1 de Upsell)
  basic: "https://pay.hotmart.com/F108803262G?off=u6hqzbz0&checkoutMode=10",

  // Botão do Plano Completo R$ 27,90 na seção de oferta (#oferta)
  complete: "https://pay.hotmart.com/F108803262G?off=p5qknj4k&checkoutMode=10",

  // Botão principal do Popup 1 (Upsell no clique do Básico -> Completo por R$ 21,99)
  upsellComplete: "https://pay.hotmart.com/F108803262G?off=wzy40hog&checkoutMode=10",

  // Botão principal do Popup 2 (Back Redirect / Exit Intent -> Completo por R$ 19,90)
  exitComplete: "https://pay.hotmart.com/F108803262G?off=95z3w96w&checkoutMode=10",
} as const;

export const OFFER_PRICES = {
  basicOriginal: "R$ 39,90",
  basicCurrent: "R$ 17,90",
  basicInstallments: "À vista ou 2x de R$ 9,42 no cartão. Total parcelado: R$ 18,84.",
  completeOriginal: "R$ 59,90",
  completeCurrent: "R$ 27,90",
  completeInstallments: "À vista ou 3x de R$ 9,96 no cartão. Total parcelado: R$ 29,88.",
  upsellComplete: "R$ 21,99",
  exitComplete: "R$ 19,90",
} as const;

export function isExternalCheckoutUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}