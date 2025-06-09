import { Button } from "@/components/ui/button";
import { Rocket, Play } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@assets/image.jpeg";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero"
      className="full-width-bg section-spacing min-h-screen flex items-end relative overflow-hidden"
    >
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          filter: 'blur(1px)',
          transform: 'scale(1.05)'
        }}
      />
      <div className="container relative z-10 pb-80">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-6xl mx-auto"
        >
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl leading-tight"
            style={{ 
              color: '#ffffff', 
              marginBottom: '1.5rem', 
              textShadow: '2px 2px 8px rgba(0,0,0,0.8)',
              fontWeight: '200',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
              letterSpacing: '-0.025em'
            }}
          >
            The World's First AI-Powered Personal Health Intelligence System
          </h1>
          <p 
            className="text-base md:text-lg leading-relaxed"
            style={{ 
              color: '#ffffff', 
              marginBottom: '1.5rem', 
              maxWidth: '50rem', 
              margin: '0 auto 1.5rem auto', 
              textShadow: '1px 1px 4px rgba(0,0,0,0.8)',
              fontWeight: '300',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
              lineHeight: '1.6'
            }}
          >
            Continuously optimize your entire body — biomarkers, DNA, appearance, nutrition, fitness, therapies & beauty — with an adaptive plan that evolves as you do.
          </p>
          <div 
            className="mb-8 p-4 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 max-w-4xl mx-auto"
            style={{ marginBottom: '2.5rem' }}
          >
            <p 
              className="text-sm md:text-base font-light text-center"
              style={{ 
                color: '#ffffff',
                textShadow: '1px 1px 3px rgba(0,0,0,0.5)',
                fontWeight: '300'
              }}
            >
              No wearable required — works with your tests & devices • Plans adapt in real-time • Powered by ancient wisdom + modern AI
            </p>
          </div>
          <div className="flex justify-center items-center">
            <Button 
              onClick={() => scrollToSection("early-access")}
              className="bg-primary hover:bg-[#7e5b48] text-white rounded-full px-8 py-3 text-base transition-all transform hover:scale-105 shadow-lg border-0"
              style={{ 
                fontSize: '16px',
                fontWeight: '300'
              }}
            >
              <Rocket className="mr-2 h-4 w-4" />
              Join Early Access
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
