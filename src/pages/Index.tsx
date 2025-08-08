
import Navigation from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { FAQSection } from "@/components/FAQSection";
import { PurchaseSection } from "@/components/PurchaseSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <section id="features-section">
        <FeaturesSection />
      </section>
      <section id="faq-section">
        <FAQSection />
      </section>
      <section id="purchase-section">
        <PurchaseSection />
      </section>
    </div>
  );
};

export default Index;
