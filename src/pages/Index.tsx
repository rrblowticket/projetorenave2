import TopBanner from "@/components/TopBanner";
import HeroSection from "@/components/HeroSection";
import DemoCarousel from "@/components/DemoCarousel";
import WhatYouFindSection from "@/components/WhatYouFindSection";
import UrgencyRedSection from "@/components/UrgencyRedSection";
import IdealForYouSection from "@/components/IdealForYouSection";
import WhatYouGetSection from "@/components/WhatYouGetSection";
import BonusSection from "@/components/BonusSection";
import PricingSection from "@/components/PricingSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import HowToAccessSection from "@/components/HowToAccessSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";

const Index = () => {
  return (
    <main className="min-h-screen bg-background pb-20 md:pb-0">
      <TopBanner />
      <HeroSection />
      <DemoCarousel />
      <WhatYouFindSection />
      <UrgencyRedSection />
      <IdealForYouSection />
      <WhatYouGetSection />
      <BonusSection />
      <PricingSection />
      <GuaranteeSection />
      <HowToAccessSection />
      <FAQSection />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
};

export default Index;
