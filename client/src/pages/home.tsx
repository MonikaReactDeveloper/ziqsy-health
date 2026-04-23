import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import HowItWorksSection from "@/components/how-it-works-section";
import WhyZiqsySection from "@/components/why-ziqsy-section";
import SegmentSelectorSection from "@/components/segment-selector-section";
import FeaturesSection from "@/components/features-section";
import MethodologySection from "@/components/methodology-section";
import BlogSection from "@/components/blog-section";
import EarlyAccessSection from "@/components/early-access-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral">
      <Navigation />
      <HeroSection />
      <HowItWorksSection />
      <SegmentSelectorSection />
      {/* <FeaturesSection /> */}
      <WhyZiqsySection />
      <MethodologySection />
      <BlogSection />
      {/* <EarlyAccessSection /> */}
      <Footer />
    </div>
  );
}
