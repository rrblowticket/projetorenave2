import { useEffect } from "react";
import { ArrowRight, Check, ChevronDown, ShieldCheck, Sparkles } from "lucide-react";

const checkoutBasic = "https://pay.hotmart.com/S108526083Y?off=vgv4yg85&checkoutMode=10";
const checkoutComplete = "https://pay.hotmart.com/S108526083Y?off=ej7jffrm&checkoutMode=10";

const proofPoints = [
  { value: "01", label: "manual visual" },
  { value: "04", label: "bônus práticos" },
  { value: "Hoje", label: "acesso digital" },
];

const bonuses = [
  ["02_Bonus_Preparacao.webp", "Checklist de preparação"],
  ["03_Bonus_Responsabilidades.webp", "Quadro de responsabilidades"],
  ["04_Bonus_Treinamento.webp", "Roteiro de treinamento"],
  ["05_Bonus_Conferencia.webp", "Ficha de conferência"],
];

const faqs = [
  ["Como recebo o material?", "Após a confirmação do pagamento, o acesso é enviado por WhatsApp e e-mail."],
  ["O que vem no Plano Completo?", "O manual integral e os quatro bônus de aplicação, sem cobrança adicional."],
  ["Para quem este material foi feito?", "Para donos, gestores e equipes de revendas que precisam consultar situações RENAVE e organizar conferências sem depender de explicações soltas."],
  ["O manual substitui orientação profissional?", "Não. É um material educativo para organizar a compreensão e as conferências da rotina."],
];

const TestPage = () => {
  useEffect(() => {
    document.title = "RENAVE na Prática | Manual visual para revendas";
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    description?.setAttribute("content", "Um manual visual e quatro bônus para revendas entenderem operações RENAVE, conferirem informações e orientarem a equipe.");
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    robots.content = window.location.pathname === "/teste" ? "noindex,nofollow" : "index,follow";
  }, []);

  return (
    <main className="min-h-screen bg-[#f7f4ed] pb-24 text-[#102a3a]" style={{ fontFamily: "Montserrat, Inter, system-ui, sans-serif" }}>
      <div className="bg-[#0b766d] px-4 py-3 text-center text-[12px] font-extrabold uppercase tracking-[0.08em] text-white sm:text-[14px]">
        Material direto para começar a organizar a rotina hoje
      </div>

      <section className="overflow-hidden bg-[#163d5b] px-5 pb-10 pt-8 text-white sm:pb-14 sm:pt-12">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#dff56d] sm:text-xs">
              <Sparkles className="h-4 w-4" /> Para donos, gestores e equipes de revendas
            </div>
            <h1 className="max-w-2xl text-[34px] font-black leading-[1.04] tracking-[-0.04em] sm:text-[52px]">
              Entenda o RENAVE antes que a dúvida vire retrabalho.
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-[1.6] text-white/85 sm:text-[19px]">
              Um manual visual para consultar situações com veículos próprios e consignados, reconhecer responsabilidades e reduzir o improviso antes do próximo encaminhamento.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#oferta" className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-[#a8e820] px-6 text-center text-[15px] font-black uppercase text-[#102a3a] shadow-[0_5px_0_#6c9b16] transition-transform hover:translate-y-[-1px]">
                Ver manual e bônus <ArrowRight className="h-5 w-5" />
              </a>
              <span className="text-center text-[13px] font-semibold text-white/75 sm:text-left">Acesso digital por WhatsApp e e-mail</span>
            </div>
            <div className="mt-7 grid max-w-lg grid-cols-3 gap-2 border-t border-white/15 pt-5">
              {proofPoints.map((point) => (
                <div key={point.label}>
                  <strong className="block text-[19px] font-black text-[#dff56d] sm:text-[24px]">{point.value}</strong>
                  <span className="text-[10px] font-semibold uppercase leading-tight text-white/65 sm:text-[11px]">{point.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[470px]">
            <div className="absolute inset-5 rounded-full bg-[#a8e820]/15 blur-3xl" />
            <picture>
              <source media="(max-width: 640px)" srcSet="/assets/optimized/01_Principal-mobile.webp" />
              <img src="/assets/optimized/01_Principal.webp" alt="Mockup do manual RENAVE na Prática" className="relative w-full drop-shadow-[0_24px_30px_rgba(0,0,0,0.28)]" width="1254" height="1254" fetchPriority="high" />
            </picture>
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#0b766d]">Prova do conteúdo</p>
            <h2 className="mt-2 text-[28px] font-black leading-[1.1] tracking-[-0.03em] sm:text-[40px]">Você não compra uma promessa vaga. Você vê o que vai consultar.</h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#47606e] sm:text-[17px]">O material foi organizado por situações da rotina: compra de particular, estoque, consignação, documentos, responsabilidades, conferências e encaminhamento de pendências.</p>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              ["Situação", "Entenda o cenário antes de agir."],
              ["Responsabilidade", "Reconheça quem participa e o que reunir."],
              ["Conferência", "Organize o próximo passo com checklist."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-[#d8e2df] bg-white p-5 shadow-[0_8px_24px_rgba(16,42,58,0.06)]">
                <Check className="h-5 w-5 text-[#0b766d]" strokeWidth={3} />
                <h3 className="mt-4 text-[16px] font-black">{title}</h3>
                <p className="mt-1 text-[14px] leading-[1.55] text-[#58707c]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-10 sm:py-14">
        <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[0.78fr_1.22fr] md:gap-12">
          <img src="/assets/optimized/07_Imagem_Conteudo.webp" alt="Exemplo visual do conteúdo do manual" className="mx-auto w-full max-w-[380px] rounded-2xl" width="1086" height="1448" loading="lazy" />
          <div>
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#0b766d]">O que entra no manual</p>
            <h2 className="mt-2 text-[28px] font-black leading-[1.1] tracking-[-0.03em] sm:text-[38px]">Uma referência rápida para a equipe consultar no dia a dia.</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Conceitos em linguagem simples", "Casos fictícios comentados", "Fluxos visuais por situação", "Documentos e responsabilidades", "Consignação e veículos próprios", "Checklists e encaminhamentos"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] font-semibold leading-[1.45] text-[#35515f]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0b766d]" strokeWidth={3} />{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#eaf3ef] px-5 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.12em] text-[#0b766d]">Plano Completo</p>
              <h2 className="mt-2 text-[28px] font-black leading-[1.1] tracking-[-0.03em] sm:text-[38px]">Quatro ferramentas para transformar leitura em rotina.</h2>
            </div>
            <span className="w-fit rounded-full bg-[#a8e820] px-3 py-2 text-[11px] font-black uppercase text-[#102a3a]">Incluídos sem custo extra</span>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {bonuses.map(([image, title], index) => (
              <article key={image} className="overflow-hidden rounded-2xl border border-[#d3e3dc] bg-white shadow-[0_8px_20px_rgba(16,42,58,0.06)]">
                <img src={`/assets/optimized/${image}`} alt={title} className="aspect-square w-full object-contain" width="1254" height="1254" loading="lazy" />
                <div className="p-3"><span className="text-[10px] font-black uppercase text-[#0b766d]">Bônus {index + 1}</span><h3 className="mt-1 text-[13px] font-extrabold leading-[1.25]">{title}</h3></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="oferta" className="bg-[#163d5b] px-5 py-10 text-white sm:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#dff56d]">Escolha o nível de aplicação</p>
            <h2 className="mt-2 text-[30px] font-black leading-[1.05] tracking-[-0.03em] sm:text-[42px]">Evite improvisar na próxima operação. Comece com o manual ou equipe a rotina completa.</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl bg-white p-6 text-[#102a3a]">
              <h3 className="text-xl font-black">Plano Básico</h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-[#58707c]">Para quem quer uma referência objetiva de consulta, com conceitos, casos, fluxos e checklists.</p>
              <div className="mt-5 text-[38px] font-black leading-none">R$17,90</div>
              <a href={checkoutBasic} target="_blank" rel="noreferrer" className="mt-5 flex min-h-[52px] items-center justify-center rounded-xl bg-[#a8e820] px-4 text-center text-sm font-black uppercase shadow-[0_4px_0_#6c9b16]">Quero o básico</a>
            </article>
            <article className="relative rounded-2xl border-2 border-[#a8e820] bg-[#0f3149] p-6 text-white shadow-[0_14px_35px_rgba(0,0,0,0.2)]">
              <span className="absolute right-4 top-4 rounded-full bg-[#a8e820] px-3 py-1 text-[10px] font-black uppercase text-[#102a3a]">Melhor valor</span>
              <h3 className="text-xl font-black">Plano Completo</h3>
              <p className="mt-2 max-w-sm text-[14px] leading-[1.55] text-white/75">Para quem quer transformar a leitura em rotina: manual + quatro bônus para preparar, orientar, treinar e conferir.</p>
              <div className="mt-5 text-[38px] font-black leading-none text-[#dff56d]">R$27,90</div>
              <a href={checkoutComplete} target="_blank" rel="noreferrer" className="mt-5 flex min-h-[52px] items-center justify-center rounded-xl bg-[#a8e820] px-4 text-center text-sm font-black uppercase text-[#102a3a] shadow-[0_4px_0_#6c9b16]">Quero o completo</a>
            </article>
          </div>
          <div className="mt-6 flex flex-col items-center justify-center gap-2 text-center text-[13px] text-white/75 sm:flex-row sm:gap-5"><span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-[#dff56d]" />Compra simples e acesso digital</span><span>Entrega por WhatsApp e e-mail</span><span>Acesso vitalício para download</span></div>
        </div>
      </section>

      <section className="px-5 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-[28px] font-black tracking-[-0.03em] sm:text-[38px]">Dúvidas rápidas</h2>
          <div className="mt-6 space-y-2">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-xl border border-[#d8e2df] bg-white px-4 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14px] font-extrabold">{question}<ChevronDown className="h-4 w-4 shrink-0 text-[#0b766d] transition-transform group-open:rotate-180" /></summary>
                <p className="mt-3 pr-6 text-[14px] leading-[1.6] text-[#58707c]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#d8e2df] px-5 py-8 text-center text-[11px] leading-[1.6] text-[#6b7e86]">
        Material educativo independente. Não substitui orientação profissional, credenciamento ou confirmação dos procedimentos aplicáveis na UF, integradora ou órgão competente.
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 p-3 shadow-[0_-8px_28px_rgba(16,42,58,0.15)] backdrop-blur sm:hidden">
        <a href="#oferta" className="flex min-h-[50px] items-center justify-center rounded-xl bg-[#a8e820] px-4 text-center text-[14px] font-black uppercase text-[#102a3a] shadow-[0_4px_0_#6c9b16]">Ver planos e bônus</a>
      </div>
    </main>
  );
};

export default TestPage;
