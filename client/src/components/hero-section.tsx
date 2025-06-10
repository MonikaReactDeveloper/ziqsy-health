import { Play } from "lucide-react";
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
      className="full-width-bg section-spacing min-h-screen relative overflow-hidden"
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
      
      {/* Quote in bottom left corner */}
      <div className="absolute bottom-8 left-8 z-20 max-w-xs">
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
          "Continuously optimize your entire<br />
          body - biomarkers, DNA,<br />
          appearance, nutrition, fitness,<br />
          therapies & beauty,<br />
          with an adaptive<br />
          plan that evolves<br />
          as you do."
        </blockquote>
      </div>
      
      {/* Text in bottom right corner */}
      <div className="absolute bottom-8 right-8 z-20 max-w-xs text-right">
        <p 
          className="text-sm leading-tight"
          style={{
            color: '#ffffff',
            textShadow: '1px 1px 4px rgba(0,0,0,0.8)',
            fontWeight: '300',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            lineHeight: '1.4'
          }}
        >
          No wearable required - works with your tests & devices • Plans adapt in real-time • Powered by ancient wisdom + modern AI
        </p>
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
