import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { PricingSection } from "@/components/PricingSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { ExploreSection } from "@/components/ExploreSection";
import { AppDownloadSection } from "@/components/AppDownloadSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <WhyChooseSection />
      <ExploreSection />
      <AppDownloadSection />
      <Footer />
    </div>
  );
};

export default Index;
