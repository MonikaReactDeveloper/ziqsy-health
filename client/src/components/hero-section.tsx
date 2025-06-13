import { Play } from "lucide-react";
import { motion } from "framer-motion";
import heroVideo from "@assets/171116-844787898_small (online-video-cutter.com)_1749825677434.mp4";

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
      <video
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          transform: 'scale(1.05)'
        }}
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={heroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Pink overlay */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          background: 'rgba(255, 192, 203, 0.15)',
          mixBlendMode: 'multiply'
        }}
      />

      
      {/* Quote - responsive positioning */}
      <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 z-20 max-w-[280px] md:max-w-xs lg:max-w-sm text-right">
        <blockquote 
          className="leading-tight italic"
          style={{
            fontSize: '0.4rem',
            color: '#ffffff',
            textShadow: '1px 1px 4px rgba(0,0,0,0.8)',
            fontWeight: '300',
            fontFamily: 'Georgia, "Times New Roman", serif',
            lineHeight: '1.5',
            fontStyle: 'italic'
          }}
        >
          <span className="block lg:hidden">
            "Continuously optimize your entire body - biomarkers, DNA, appearance, nutrition, fitness,<br />
            therapies & beauty, with an adaptive plan that evolves as you do"
          </span>
          <span className="hidden lg:block">
            "Continuously optimize your entire body - biomarkers, DNA, appearance, nutrition, fitness,<br />
            therapies & beauty, with an adaptive plan that evolves as you do"
          </span>
        </blockquote>
      </div>
      
      <div className="absolute left-4 md:left-8 z-10 max-w-2xl" style={{ top: '18vh' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 
          className="text-4xl md:text-5xl lg:text-6xl leading-tight text-left"
          style={{ 
            color: '#ffffff', 
            marginBottom: '1.5rem', 
            textShadow: '2px 2px 8px rgba(0,0,0,0.8)',
            fontWeight: '400',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            letterSpacing: '-0.025em'
          }}
        >
            <span className="block lg:inline">The World's First AI-Powered</span>{' '}
            <span className="block lg:inline whitespace-nowrap">Personal Health Intelligence System</span>
        </h1>
        </motion.div>
      </div>
    </section>
  );
}
