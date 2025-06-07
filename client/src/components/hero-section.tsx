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
      className="full-width-bg section-spacing min-h-screen flex items-end relative overflow-hidden"
    >
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          filter: 'blur(3.5px)',
          transform: 'scale(1.1)'
        }}
      />
      <div className="container relative z-10 pb-80">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 style={{ color: '#ffffff', marginBottom: 'var(--space-lg)', textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
            Your Body, Your Rules,{" "}
            <span className="bg-gradient-to-r from-[#f4b896] to-[#e8c7a6] bg-clip-text text-transparent">
              Your Results
            </span>
          </h1>
          <p style={{ color: '#ffffff', marginBottom: 'var(--space-3xl)', maxWidth: '48rem', margin: '0 auto var(--space-3xl) auto', textShadow: '1px 1px 3px rgba(0,0,0,0.7)' }}>
            No time for health? Ziqsy syncs with your life - Dynamic plans that follow your routine, not fight it
          </p>
          <div className="flex justify-center items-center">
            <Button 
              onClick={() => scrollToSection("early-access")}
              className="bg-primary hover:bg-[#7e5b48] transition-all transform hover:scale-105 shadow-lg"
              style={{ color: '#ffffff', padding: 'var(--space-lg) var(--space-3xl)', fontSize: '18px' }}
            >
              <Rocket className="mr-2 h-5 w-5" />
              Join Early Access
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
