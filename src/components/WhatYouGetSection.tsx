import { ArrowRight, Check, Zap } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import composition from "@/assets/06_Composicao_Final.webp.asset.json";

const items = [
  "Explicações em linguagem simples",
  "Conteúdo organizado por situação da revenda",
  "Índice para localizar os assuntos",
  "Conceitos sobre o que o RENAVE registra",
  "Comparação entre estoque e transferência de propriedade",
  "Participantes e responsabilidades conforme o cenário",
  "Funções dos principais documentos",
  "Preparação da loja e conferências iniciais",
  "Compra de veículo de particular",
  "Veículo já pertencente ao estabelecimento",
  "Operações entre lojas",
  "Consignação e pontos a confirmar",
  "Venda de veículos próprios e consignados",
  "Devolução e alterações aplicáveis",
  "Entrega e acompanhamento documental",
  "Financiamento: participantes e dependências",
  "Identificação e encaminhamento de pendências",
  "Casos fictícios comentados",
  "Fluxos visuais para acompanhar as situações",
  "Quadros de responsabilidades e checklists",
  "Organização e treinamento da equipe",
  "Exercícios com respostas comentadas",
  "Glossário, fontes e identificação da versão",
  "Acesso vitalício ao material para download",
];

const WhatYouGetSection = () => {
  const scrollToOffer = () => {
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-[hsl(var(--lp-ivory))] px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#a8e820] px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.08em] text-[#102a3a] sm:text-[12px]">
          <Zap className="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true" />
          <span>Material digital em PDF</span>
        </div>

        <h2 className="text-[28px] font-black leading-[1.08] tracking-[-0.03em] text-[hsl(var(--lp-ink))] sm:text-[40px]">
          Tudo o que você vai <span className="text-[hsl(var(--lp-teal))]">receber</span>
        </h2>

        <div className="mt-7 rounded-3xl border border-white/10 bg-[#163d5b] p-6 text-white shadow-[0_20px_50px_rgba(15,49,73,0.22)] sm:p-10">
          <h3 className="text-[21px] font-black leading-[1.2] text-white sm:text-[26px]">
            RENAVE na Prática: manual integral em PDF
          </h3>

          <div className="my-6 flex justify-center">
            <ImagePlaceholder
              src={composition.url}
              label="Composição do manual RENAVE na Prática e dos quatro bônus"
              dark
              loading="lazy"
              width={1254}
              height={1254}
              className="mx-auto aspect-square w-full max-w-[380px]"
            />
          </div>

          <ul className="grid grid-cols-1 gap-x-6 gap-y-3 text-left md:grid-cols-2">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-[#a8e820]"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                <span className="text-[14px] font-medium leading-[1.5] text-white/90 sm:text-[15px]">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-7 text-[15px] font-black uppercase tracking-[0.06em] text-[#dff56d] sm:text-[18px]">
            Aprenda em sequência e consulte por situação
          </p>

          <div className="mt-5 flex justify-center">
            <button type="button" onClick={scrollToOffer} className="lp-cta-btn w-full sm:w-auto">
              <span>QUERO APROVEITAR</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-4 text-[13px] font-medium text-white/75 sm:text-[14px]">
            Você recebe o acesso após a confirmação do pagamento, por WhatsApp e e-mail.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhatYouGetSection;
