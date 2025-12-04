import Header from "@/app/components/common/Header";
import HeroSection from "@/app/components/sections/HeroSection";
import TextTransitionSection from "@/app/components/sections/TextTransitionSection";
import MoeMoney from "@/app/components/sections/moe-money/MoeMoney";
import PlugCustomizeAutomate from "@/app/components/sections/PlugCustomizeAutomate";
import ImplementationGuarantee from "@/app/components/sections/ImplementationGuarantee";
import GenericTools from "@/app/components/sections/GenericTools";
import FeaturesSnapshot from "@/app/components/sections/FeaturesSnapshot";
import FAQSection from "@/app/components/sections/FAQSection";
import GiveASeat from "@/app/components/sections/GiveASeat";
import Footer from "@/app/components/common/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <TextTransitionSection/>
        <MoeMoney />
        <PlugCustomizeAutomate />
        <ImplementationGuarantee />
        <GenericTools />
        <FeaturesSnapshot />
        <FAQSection />
        <GiveASeat />
      </main>
      <Footer />
    </>
  );
}
