import { useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import { CHECKOUT_LINKS, OFFER_PRICES, isExternalCheckoutUrl } from "@/lib/offer";

type UpsellModalProps = {
  open: boolean;
  onClose: () => void;
};

const UpsellModal = ({ open, onClose }: UpsellModalProps) => {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const upsellUrl = CHECKOUT_LINKS.upsellComplete;
  const upsellIsExternal = isExternalCheckoutUrl(upsellUrl);
  const basicUrl = CHECKOUT_LINKS.basic;
  const basicIsExternal = isExternalCheckoutUrl(basicUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091d2b]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upsell-modal-title"
      data-testid="upsell-modal"
      onClick={onClose}
    >
      <div
        className="lp-modal-enter relative max-h-[92dvh] w-full max-w-[440px] overflow-y-auto rounded-2xl bg-white p-6 text-center text-[#102a3a] shadow-[0_24px_60px_rgba(9,29,43,0.45)] sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar oferta especial"
          data-testid="upsell-modal-close"
          className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full text-[#47606e] transition-colors hover:bg-[#f1f5f9] hover:text-[#102a3a]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <p className="px-9 text-[12px] font-black uppercase tracking-[0.1em] text-[hsl(var(--lp-danger))]">
          Antes de finalizar
        </p>

        <h2
          id="upsell-modal-title"
          className="mt-2 text-[24px] font-black leading-[1.12] tracking-[-0.02em] text-[#102a3a] sm:text-[28px]"
        >
          Leve tudo do Plano Completo por apenas {OFFER_PRICES.upsellComplete}
        </h2>

        <p className="mt-3 text-[14px] leading-[1.55] text-[#47606e] sm:text-[15px]">
          Aproveite os quatro bônus e o material completo pelo mesmo acesso digital, com uma
          condição especial nesta escolha.
        </p>

        <div className="mt-5 rounded-2xl border-2 border-[#a8e820] bg-[#edfbd6] p-5 text-center sm:p-6">
          <p className="text-[11px] font-black uppercase tracking-[0.08em] text-[#2e5210] sm:text-[12px]">
            Melhor custo-benefício
          </p>

          <p className="mt-2 text-[14px] font-bold text-[hsl(var(--lp-danger))] line-through">
            De {OFFER_PRICES.upsellOriginal} por
          </p>
          <p className="mx-auto mt-2 w-fit animate-pulse rounded-full bg-[hsl(var(--lp-danger))] px-3 py-1 text-[13px] font-black uppercase tracking-wide text-white">
            {OFFER_PRICES.upsellDiscount}
          </p>
          <div className="mt-2 text-[38px] font-black leading-none text-[#102a3a] sm:text-[44px]">
            {OFFER_PRICES.upsellComplete}
          </div>

          <p className="mt-1.5 text-[13px] font-semibold text-[#2e5210] sm:text-[14px]">
            Plano Completo com todos os bônus
          </p>

          <a
            href={upsellUrl}
            target={upsellIsExternal ? "_blank" : undefined}
            rel={upsellIsExternal ? "noopener noreferrer" : undefined}
            onClick={(event) => {
              if (!upsellIsExternal) {
                event.preventDefault();
              }
            }}
            data-checkout-slot="upsellComplete"
            data-testid="upsell-accept-cta"
            className="lp-cta-btn mt-4 w-full text-[13px] sm:text-[15px]"
          >
            <span>QUERO LEVAR O COMPLETO POR {OFFER_PRICES.upsellComplete}</span>
            <ArrowRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-5 text-[13px] font-medium text-[#47606e]">
          Prefere manter somente o material básico?
        </p>

        <a
          href={basicUrl}
          target={basicIsExternal ? "_blank" : undefined}
          rel={basicIsExternal ? "noopener noreferrer" : undefined}
          onClick={(event) => {
            if (!basicIsExternal) {
              event.preventDefault();
            }
          }}
          data-checkout-slot="basic"
          data-testid="upsell-decline-basic-cta"
          className="mt-2.5 flex min-h-[48px] w-full items-center justify-center rounded-xl border-2 border-[#cfd8dc] bg-white px-4 py-3 text-center text-[12px] font-black uppercase tracking-[0.03em] text-[#102a3a] transition-colors hover:border-[#90a4ae] hover:bg-[#f8fafc] sm:text-[13px]"
        >
          SIM, QUERO SOMENTE O BÁSICO POR {OFFER_PRICES.basicCurrent}
        </a>
      </div>
    </div>
  );
};

export default UpsellModal;
