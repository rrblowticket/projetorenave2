import { Check } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import contentImage from "@/assets/07_Imagem_Conteudo.webp.asset.json";

const items = [
  {
    title: "Entenda as operações",
    description:
      "Compreenda os principais cenários com veículos próprios e consignados. Diferencie registro de estoque, documentação e transferência para reconhecer qual situação precisa ser analisada.",
  },
  {
    title: "Documentos e responsabilidades",
    description:
      "Entenda as funções dos principais documentos e a participação da loja, proprietário, comprador e profissionais envolvidos. Saiba quais informações reunir para conversar com cada responsável.",
  },
  {
    title: "Aprenda com casos e fluxos",
    description:
      "Acompanhe situações fictícias comentadas e sequências visuais que conectam os conceitos à rotina. Identifique pontos de atenção e etapas que dependem de confirmação.",
  },
  {
    title: "Confira e encaminhe pendências",
    description:
      "Utilize perguntas e checklists para organizar a conferência, reconhecer o que falta e identificar o responsável ou canal apropriado para o próximo encaminhamento.",
  },
];

const WhatYouFindSection = () => {
  return (
    <section className="bg-white px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
          <p className="text-xs font-black uppercase tracking-[0.12em] text-[hsl(var(--lp-teal))]">
            Prova do conteúdo
          </p>
          <h2 className="mt-2 text-[26px] font-black leading-[1.12] tracking-[-0.03em] text-[hsl(var(--lp-ink))] sm:text-[38px]">
            O que você encontra no RENAVE na Prática
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[hsl(var(--lp-ink-muted))] sm:text-[17px]">
            Você não compra uma promessa vaga — o material foi organizado por situações reais da
            rotina da loja.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
          <div className="mx-auto w-full max-w-[380px]">
            <ImagePlaceholder
              src={contentImage.url}
              label="Exemplo ilustrativo do manual RENAVE na Prática"
              loading="lazy"
              width={1086}
              height={1448}
              className="mx-auto aspect-[3/4] w-full max-w-[380px]"
            />
          </div>

          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-[#d8e2df] bg-[#f7f4ed] p-5 shadow-[0_6px_20px_rgba(16,42,58,0.05)] sm:p-6"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0b766d] text-white">
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[17px] font-extrabold text-[hsl(var(--lp-ink))] sm:text-[19px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[hsl(var(--lp-ink-muted))] sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatYouFindSection;
