import { Check } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import preparation from "@/assets/02_Bonus_Preparacao.webp.asset.json";
import responsibilities from "@/assets/03_Bonus_Responsabilidades.webp.asset.json";
import training from "@/assets/04_Bonus_Treinamento.webp.asset.json";
import conference from "@/assets/05_Bonus_Conferencia.webp.asset.json";



const bonuses = [
  {
    number: 1,
    image: preparation.url,
    title: "Checklist de Preparação da Revenda para o RENAVE",
    description:
      "Folha imprimível em PDF para conferir situação cadastral, acessos, integradora, responsáveis internos e orientações aplicáveis. Organize a preparação e identifique confirmações pendentes. Não constitui aprovação oficial.",
    value: "R$17,90",
  },
  {
    number: 2,
    image: responsibilities.url,
    title: "Quem Faz o Quê — Quadro de Responsabilidades",
    description:
      "Quadro em PDF com participantes, responsabilidades por cenário, informações a reunir e encaminhamentos. Um apoio para orientar quem acompanha cada ponto, sem substituir atribuições legais ou orientação profissional.",
    value: "R$19,90",
  },
  {
    number: 3,
    image: training.url,
    title: "Roteiro de Treinamento da Equipe",
    description:
      "Roteiro em PDF para apresentar conceitos, discutir os casos do manual e registrar dúvidas que precisam de confirmação. Um ponto de partida para organizar a orientação interna. Não equivale a curso certificado.",
    value: "R$17,90",
  },
  {
    number: 4,
    image: conference.url,
    title: "Ficha de Conferência da Operação",
    description:
      "Formulário estático em PDF para registrar operação, pontos conferidos, pendências, responsável, próxima ação e referência da evidência. Organize a conferência sem depender de anotações soltas. Não é sistema ou painel automatizado.",
    value: "R$14,90",
  },
];

const BonusSection = () => {
  return (
    <section
      className="py-[40px] md:py-[70px] px-5 md:px-[60px]"
      style={{ backgroundColor: "hsl(var(--lp-green-pale))" }}
    >
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-10">
          <p
            className="text-[18px] md:text-[24px] mb-3"
            style={{
              fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
              fontWeight: 500,
              color: "hsl(var(--lp-white) / 0.95)",
            }}
          >
            Além do manual, sua compra inclui quatro bônus de aplicação
          </p>

          <p
            className="text-[18px] md:text-[24px] underline mb-4 md:mb-5"
            style={{
              fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
              fontWeight: 600,
              color: "hsl(var(--lp-danger))",
            }}
          >
            Apoio para organizar conferências e orientar a equipe
          </p>

          <h2
            className="text-[28px] md:text-[40px] leading-[1.05]"
            style={{
              fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
              fontWeight: 800,
              color: "hsl(var(--lp-white))",
            }}
          >
            BÔNUS DISPONÍVEIS SOMENTE
            <br className="hidden md:block" />
            <span className="md:hidden"> </span>
            <span style={{ color: "hsl(var(--lp-lime))" }}>NO PLANO COMPLETO</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6">
          {bonuses.map((bonus) => (
            <div
              key={bonus.number}
              className="rounded-[18px] overflow-hidden flex flex-col"
              style={{
                backgroundColor: "hsl(var(--lp-white))",
                boxShadow: "0 18px 50px hsl(var(--lp-black) / 0.4)",
                border: "1px solid hsl(var(--lp-white) / 0.08)",
              }}
            >
              <div className="relative flex flex-col items-center justify-center">
                <div
                  className="self-start mt-3 ml-3 inline-flex items-center justify-center rounded-full px-3.5 h-[28px]"
                  style={{ backgroundColor: "hsl(var(--lp-lime))" }}
                >
                  <span
                    className="text-[14px] md:text-[16px] font-extrabold"
                    style={{
                      fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
                      color: "hsl(var(--lp-black))",
                    }}
                  >
                    BÔNUS #{bonus.number}
                  </span>
                </div>
                <ImagePlaceholder src={bonus.image} label={`Bônus ${bonus.number}: ${bonus.title}`} className="w-full aspect-[4/3]" />
              </div>

              <div className="p-5 flex flex-col flex-grow text-left">
                <h3
                  className="text-[17px] md:text-[18px] leading-[1.15] mb-2"
                  style={{
                    fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
                    fontWeight: 700,
                    color: "hsl(var(--lp-black))",
                  }}
                >
                  {bonus.title}
                </h3>

                <div className="flex items-start gap-2 mb-3">
                  <Check
                    className="w-[18px] h-[18px] flex-shrink-0 mt-0.5"
                    style={{ color: "hsl(var(--lp-check))" }}
                    strokeWidth={3}
                  />
                  <p
                    className="text-[15px] md:text-[18px] leading-[1.5]"
                    style={{
                      fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
                      fontWeight: 500,
                      color: "hsl(var(--lp-black) / 0.75)",
                    }}
                  >
                    {bonus.description}
                  </p>
                </div>

                <div className="mt-auto">
                  <div
                    className="inline-flex max-w-full items-center justify-center rounded-full px-2 h-[34px]"
                    style={{ backgroundColor: "hsl(var(--lp-lime))" }}
                  >
                    <span
                      className="text-[10px] sm:text-[11px] font-extrabold whitespace-nowrap"
                      style={{
                        fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
                        color: "hsl(var(--lp-black))",
                      }}
                    >
                      Valor atribuído: {bonus.value} - INCLUÍDO
                    </span>
                  </div>

                  <p
                    className="text-[14px] md:text-[16px] mt-3 leading-[1.3]"
                    style={{
                      fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
                      fontWeight: 700,
                      color: "hsl(var(--lp-danger))",
                    }}
                  >
                    SEM COBRANÇA ADICIONAL
                    <br />
                    NO PLANO COMPLETO
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BonusSection;
