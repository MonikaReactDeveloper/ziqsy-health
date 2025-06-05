import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import FeaturesSection from "@/components/features-section";
import MethodologySection from "@/components/methodology-section";
import VideoSection from "@/components/video-section";
import BlogSection from "@/components/blog-section";
import EarlyAccessSection from "@/components/early-access-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <MethodologySection />
      <VideoSection />
      <BlogSection />
      <EarlyAccessSection />
      <Footer />
    </div>
  );
}
