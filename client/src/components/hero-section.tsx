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
      
      {/* Quote in left corner */}
      <div className="absolute top-8 left-8 z-20 max-w-xs">
        <blockquote 
          className="text-sm leading-tight"
          style={{
            color: '#ffffff',
            textShadow: '1px 1px 4px rgba(0,0,0,0.8)',
            fontWeight: '300',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            lineHeight: '1.4'
          }}
        >
          "Continuously optimize your entire<br />
          body - biomarkers, DNA,<br />
          appearance, nutrition, fitness,<br />
          therapies & beauty,<br />
          with an adaptive<br />
          plan that evolves<br />
          as you do."
        </blockquote>
      </div>
      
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
            className="text-sm md:text-base font-light text-center mb-8"
            style={{ 
              color: '#ffffff',
              textShadow: '1px 1px 3px rgba(0,0,0,0.5)',
              fontWeight: '300',
              marginBottom: '2.5rem'
            }}
          >
            No wearable required - works with your tests & devices • Plans adapt in real-time • Powered by ancient wisdom + modern AI
          </p>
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
