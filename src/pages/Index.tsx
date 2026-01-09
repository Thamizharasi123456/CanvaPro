import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import OfferSection from "@/components/OfferSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ProductCard from "@/components/ProductCard";
import TrustSection from "@/components/TrustSection";
import FAQSection from "@/components/FAQSection";
import SupportSection from "@/components/SupportSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <BenefitsSection />
        <OfferSection />
        <HowItWorksSection />
        <ProductCard />
        <TrustSection />
        <FAQSection />
        <SupportSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
