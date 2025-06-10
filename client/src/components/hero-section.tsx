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
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          filter: 'blur(1px)',
          transform: 'scale(1.05)'
        }}
      />
      <div className="container relative z-10 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 
            className="text-3xl md:text-4xl lg:text-5xl leading-tight mb-6"
            style={{ 
              color: '#ffffff', 
              textShadow: '2px 2px 8px rgba(0,0,0,0.7)',
              fontWeight: '200',
              letterSpacing: '-0.02em'
            }}
          >
            The World's First AI-Powered Personal Health Intelligence System
          </h1>
          <p 
            className="text-lg md:text-xl leading-relaxed mb-6"
            style={{ 
              color: '#ffffff', 
              maxWidth: '42rem', 
              margin: '0 auto 2rem auto', 
              textShadow: '1px 1px 4px rgba(0,0,0,0.6)',
              fontWeight: '300',
              lineHeight: '1.5'
            }}
          >
            <em>Continuously optimize your entire body - biomarkers, DNA, appearance, nutrition, fitness, therapies & beauty, with an adaptive plan that evolves as you do.</em>
          </p>
          <p 
            className="text-sm md:text-base font-light text-center mb-8"
            style={{ 
              color: '#ffffff',
              textShadow: '1px 1px 3px rgba(0,0,0,0.5)',
              fontWeight: '300',
              maxWidth: '36rem',
              margin: '0 auto 3rem auto'
            }}
          >
            No wearable required • Works with your tests & devices • Plans adapt in real-time • Powered by ancient wisdom + modern AI
          </p>
          <div className="flex justify-center items-center">
            <Button 
              onClick={() => scrollToSection("early-access")}
              className="bg-primary hover:bg-[#7e5b48] text-white rounded-full px-10 py-4 text-lg transition-all transform hover:scale-105 shadow-xl border-0"
              style={{ 
                fontSize: '18px',
                fontWeight: '300',
                letterSpacing: '0.01em'
              }}
            >
              <Rocket className="mr-3 h-5 w-5" />
              Join Early Access
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
