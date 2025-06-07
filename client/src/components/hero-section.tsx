import { Button } from "@/components/ui/button";
import { Rocket, Play } from "lucide-react";
import { motion } from "framer-motion";
import microscopeImage from "@assets/microscope-385364_1280.jpg";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      className="full-width-bg section-spacing min-h-screen flex items-center relative"
      style={{
        backgroundImage: `linear-gradient(rgba(245, 244, 242, 0.9), rgba(235, 232, 228, 0.9)), url(${microscopeImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Bottom gradient fade to features */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[rgba(245,244,242,1)] to-transparent pointer-events-none z-20"></div>
      
      <div className="container relative z-30">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 style={{ color: '#000000', marginBottom: 'var(--space-lg)' }}>
            Guiding Your Wellness{" "}
            <span className="bg-gradient-to-r from-[#d3a38c] to-[#7e5b48] bg-clip-text text-transparent">
              Effortlessly
            </span>
          </h1>
          <p style={{ color: '#000000', marginBottom: 'var(--space-3xl)', maxWidth: '48rem', margin: '0 auto var(--space-3xl) auto' }}>
            No time for health? Ziqsy syncs with your life - Dynamic plans that follow your routine, not fight it
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              onClick={() => scrollToSection("early-access")}
              className="bg-primary hover:bg-[#7e5b48] transition-all transform hover:scale-105 shadow-lg"
              style={{ color: '#ffffff', padding: 'var(--space-lg) var(--space-3xl)', fontSize: '18px' }}
            >
              <Rocket className="mr-2 h-5 w-5" />
              Join Early Access
            </Button>
            <Button 
              onClick={() => scrollToSection("videos")}
              variant="outline"
              className="border-black hover:bg-black transition-all"
              style={{ color: '#000000', padding: 'var(--space-lg) var(--space-3xl)', fontSize: '18px', borderColor: '#000000' }}
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
