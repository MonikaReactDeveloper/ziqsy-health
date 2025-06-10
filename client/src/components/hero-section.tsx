import { Play } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@assets/diet-695723_1280_1749587759462.jpg";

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
      className="full-width-bg section-spacing min-h-screen relative overflow-hidden"
    >
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          filter: 'blur(1px) brightness(0.8)',
          transform: 'scale(1.05)'
        }}
      />
      
      {/* Dark overlay */}
      <div 
        className="absolute inset-0 bg-black"
        style={{ opacity: 0.2 }}
      />

      
      {/* Quote - responsive positioning */}
      <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 z-20 max-w-xs sm:max-w-sm md:max-w-xs text-right">
        <blockquote 
          className="text-sm leading-tight italic"
          style={{
            color: '#ffffff',
            textShadow: '1px 1px 4px rgba(0,0,0,0.8)',
            fontWeight: '300',
            fontFamily: 'Georgia, "Times New Roman", serif',
            lineHeight: '1.5',
            fontStyle: 'italic'
          }}
        >
          <span className="hidden lg:inline">
            "Continuously optimize your entire<br />
            body - biomarkers, DNA,<br />
            appearance, nutrition, fitness,<br />
            therapies & beauty,<br />
            with an adaptive<br />
            plan that evolves<br />
            as you do"
          </span>
          <span className="hidden md:inline lg:hidden">
            "Continuously optimize your entire body -<br />
            biomarkers, DNA, appearance,<br />
            nutrition, fitness, therapies & beauty,<br />
            with an adaptive plan that<br />
            evolves as you do"
          </span>
          <span className="md:hidden">
            "Continuously optimize<br />
            your entire body -<br />
            biomarkers, DNA,<br />
            appearance, nutrition,<br />
            fitness, therapies &<br />
            beauty, with an adaptive<br />
            plan that evolves<br />
            as you do"
          </span>
        </blockquote>
      </div>
      
      <div className="absolute inset-x-0 z-10" style={{ top: '200px' }}>
        <div className="container">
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



          </motion.div>
        </div>
      </div>
    </section>
  );
}
