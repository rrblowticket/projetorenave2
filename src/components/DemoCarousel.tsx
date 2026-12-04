import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import ImagePlaceholder from "./ImagePlaceholder";
import page1 from "@/assets/1_11zon.webp.asset.json";
import page5 from "@/assets/5_11zon.webp.asset.json";
import page6 from "@/assets/6_11zon.webp.asset.json";
import page7 from "@/assets/7_11zon.webp.asset.json";
import page8 from "@/assets/8_11zon.webp.asset.json";
import page11 from "@/assets/11_11zon.webp.asset.json";
import page15 from "@/assets/15_11zon.webp.asset.json";
import page17 from "@/assets/17_11zon.webp.asset.json";
import page23 from "@/assets/23_11zon.webp.asset.json";
import page25 from "@/assets/25_11zon.webp.asset.json";

const pages = [
  { asset: page1, title: "Capa — RENAVE na Prática" },
  { asset: page5, title: "Estoque não é transferência" },
  { asset: page6, title: "Quem participa" },
  { asset: page7, title: "Três documentos, três funções" },
  { asset: page8, title: "Preparação da loja" },
  { asset: page11, title: "Compra de particular: o fluxo" },
  { asset: page15, title: "Antes de receber o consignado" },
  { asset: page17, title: "Consignação: caso comentado" },
  { asset: page23, title: "Pendências sem duplicidade" },
  { asset: page25, title: "Responsável, ação e evidência" },
];

const DemoCarousel = () => {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "start", watchDrag: true, containScroll: false },
    [AutoScroll({ speed: 2.5, startDelay: 0, stopOnInteraction: false, stopOnMouseEnter: false, stopOnFocusIn: false })]
  );

  return (
    <section
      className="py-[50px] md:py-[90px] px-0 overflow-hidden"
      style={{ backgroundColor: "hsl(var(--lp-white))" }}
    >
      <div className="text-center mb-[24px] md:mb-[44px] px-5 max-w-3xl mx-auto">
        <h2
          className="text-[26px] md:text-[40px] leading-[1.15] mb-4"
          style={{
            fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
            fontWeight: 800,
            color: "hsl(var(--lp-black))",
          }}
        >
          Entenda a situação, reconheça os envolvidos e saiba o que conferir
        </h2>
      </div>


      <div className="relative">
        <div className="overflow-hidden touch-pan-y" ref={emblaRef} aria-label="Páginas do manual" aria-roledescription="carrossel">
          <div className="flex items-center">
            {pages.map((page, index) => (
              <div key={page.asset.asset_id} aria-label={`${index + 1} de ${pages.length}`} aria-roledescription="slide" className="flex-[1_0_95%] sm:flex-[1_0_70%] md:flex-[1_0_55%] lg:flex-[1_0_40%] min-w-0 px-4">
                <ImagePlaceholder src={page.asset.url} label={page.title} className="w-full h-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoCarousel;
