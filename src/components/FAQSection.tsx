import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Como recebo o RENAVE na Prática?",
    answer: "Você recebe o acesso por WhatsApp e e-mail após a confirmação do pagamento.",
  },
  {
    question: "Qual é o formato do material?",
    answer: "O manual e os quatro bônus são digitais, em PDF. Você pode baixar os arquivos e consultar em celular, tablet ou computador com leitor de PDF.",
  },
  {
    question: "Para quem o manual foi criado?",
    answer: "Para donos, gerentes e responsáveis administrativos ou documentais de revendas que precisam compreender as operações, conferir informações, orientar funcionários e acompanhar encaminhamentos.",
  },
  {
    question: "Como localizo uma situação no manual?",
    answer: "O conteúdo conta com índice por situação. Você pode estudar em sequência para compreender os conceitos e depois consultar o assunto relacionado à dúvida da rotina.",
  },
  {
    question: "O material aborda veículos próprios da loja?",
    answer: "Sim. Aborda compra de particular, veículo já pertencente ao estabelecimento, operações entre lojas e venda de veículo próprio, com explicações e pontos de conferência.",
  },
  {
    question: "O manual também aborda consignados?",
    answer: "Sim. Apresenta participantes, responsabilidades e pontos de atenção na consignação, incluindo recebimento, venda, devolução e confirmações aplicáveis ao cenário.",
  },
  {
    question: "Há casos práticos no material?",
    answer: "Sim. O manual utiliza situações fictícias comentadas para relacionar os conceitos à rotina, com explicações, responsabilidades, fluxos e conferências.",
  },
  {
    question: "O manual explica documentos e responsabilidades?",
    answer: "Sim. Apresenta as funções dos principais documentos e a participação dos envolvidos conforme a situação, ajudando a organizar informações e dúvidas para o encaminhamento.",
  },
  {
    question: "Como são tratadas as diferenças locais?",
    answer: "A base é educativa nacional. O conteúdo distingue orientações gerais dos procedimentos e condições que precisam ser confirmados na UF, na integradora ou com o órgão competente.",
  },
  {
    question: "O manual substitui orientação profissional?",
    answer: "Não. É um material educativo de apoio à compreensão e à organização. Não substitui orientação profissional, não realiza credenciamento ou regularização e não garante transferência, financiamento ou ausência de multas.",
  },
  {
    question: "Posso imprimir o material?",
    answer: "Sim. Você pode imprimir o manual, os bônus ou as páginas que desejar para consulta e uso interno, respeitando os direitos autorais.",
  },
  {
    question: "Como funciona o acesso e o que muda entre os planos?",
    answer: "O acesso ao material para download é vitalício. Bônus disponíveis somente no Plano Completo. A entrega é idêntica, sem promessa de suporte, atualizações ou hospedagem perpétuos.",
  },
  {
    question: "Como funciona a garantia?",
    answer: "A garantia comercial é de 15 dias. Você pode solicitar o reembolso dentro desse prazo sem precisar comprovar a ineficácia do material.",
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      className="py-[25px] md:py-[50px] px-5 md:px-[60px]"
      style={{ backgroundColor: 'hsl(var(--lp-light))' }}
    >
      <div className="w-full max-w-[800px] mx-auto">
        <div className="text-center mb-[30px] md:mb-[40px]">
          <h2 
            className="text-[28px] md:text-[42px]"
            style={{ 
              fontFamily: 'Montserrat, Inter, Lato, system-ui, sans-serif',
              fontWeight: 700,
              color: 'hsl(var(--lp-black))'
            }}
          >
            Perguntas frequentes
          </h2>
          <p
            className="mt-3 text-[16px] md:text-[20px]"
            style={{
              fontFamily: 'Montserrat, Inter, Lato, system-ui, sans-serif',
              fontWeight: 400,
              color: 'hsl(var(--lp-muted))'
            }}
          >
            Tire suas dúvidas antes de escolher seu plano
          </p>
        </div>
        
        <div className="space-y-[10px]">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="rounded-[14px] overflow-hidden transition-all duration-300"
              style={{ 
                backgroundColor: 'hsl(var(--lp-white))',
                boxShadow: openIndex === index 
                  ? '0 8px 25px hsl(var(--lp-dark) / 0.12)' 
                  : '0 2px 10px hsl(var(--lp-dark) / 0.06)',
                border: '1px solid hsl(var(--lp-accent) / 0.12)'
              }}
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-[16px] md:p-[18px] text-left cursor-pointer"
              >
                <span 
                  className="text-[16px] md:text-[20px] pr-4"
                  style={{ 
                    fontFamily: 'Montserrat, Inter, Lato, system-ui, sans-serif',
                    fontWeight: 600,
                    color: 'hsl(var(--lp-black))'
                  }}
                >
                  {faq.question}
                </span>
                
                <div 
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{ 
                    backgroundColor: openIndex === index ? 'hsl(var(--lp-lime))' : 'hsl(var(--lp-accent) / 0.1)',
                  }}
                >
                  {openIndex === index ? (
                    <Minus className="w-4 h-4" style={{ color: 'hsl(var(--lp-black))' }} strokeWidth={3} />
                  ) : (
                    <Plus className="w-4 h-4" style={{ color: 'hsl(var(--lp-accent))' }} strokeWidth={3} />
                  )}
                </div>
              </button>

              {openIndex === index && (
                <div className="px-[16px] md:px-[18px] pb-[16px] md:pb-[18px]">
                  <p
                    className="text-[15px] md:text-[17px] leading-relaxed"
                    style={{
                      fontFamily: 'Montserrat, Inter, Lato, system-ui, sans-serif',
                      fontWeight: 400,
                      color: 'hsl(var(--lp-muted))'
                    }}
                  >
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-[40px]">
          <button
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center justify-center gap-3 px-8 md:px-10 h-[55px] md:h-[60px] rounded-full transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: 'hsl(var(--lp-lime))',
              fontFamily: 'Montserrat, Inter, Lato, system-ui, sans-serif',
              fontWeight: 700,
              color: 'hsl(var(--lp-black))',
              boxShadow: '0 4px 0 hsl(var(--lp-lime-shadow)), 0 8px 25px hsl(0 0% 0% / 0.15)',
            }}
          >
            <span className="text-[16px] md:text-[20px]">QUERO ESCOLHER MEU PLANO →</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
