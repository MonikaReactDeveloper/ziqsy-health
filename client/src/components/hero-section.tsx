import { Button } from "@/components/ui/button";
import { Rocket, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="section-hero section-light full-width">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
          style={{ maxWidth: '800px', margin: '0 auto' }}
        >
          <h1 style={{ 
            fontFamily: 'var(--font-primary)',
            fontWeight: 'var(--weight-ultra-thin)',
            fontSize: 'clamp(48px, 8vw, 72px)',
            lineHeight: '1.1',
            letterSpacing: '-0.02em',
            color: '#000000',
            marginBottom: 'var(--space-lg)'
          }}>
            Guiding Your Wellness<br/>Effortlessly
          </h1>
          <p className="text-block" style={{ 
            fontFamily: 'var(--font-primary)',
            fontWeight: 'var(--weight-thin)',
            fontSize: 'clamp(16px, 2.5vw, 18px)',
            lineHeight: '1.8',
            letterSpacing: '0.01em',
            color: '#000000',
            maxWidth: '600px', 
            margin: 'var(--space-lg) auto var(--space-2xl) auto'
          }}>
            Transform your daily wellness journey with personalized insights 
            that adapt to your unique lifestyle and goals.
          </p>
          <div style={{ marginTop: 'var(--space-2xl)' }}>
            <button 
              onClick={() => scrollToSection("early-access")}
              className="btn-primary"
              style={{
                background: 'transparent',
                border: '1px solid #000000',
                color: '#000000',
                padding: 'var(--space-lg) var(--space-2xl)',
                fontFamily: 'var(--font-primary)',
                fontWeight: 'var(--weight-thin)',
                fontSize: '16px',
                letterSpacing: '1px',
                borderRadius: '0',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '48px',
                marginRight: 'var(--space-md)'
              }}
            >
              Begin Your Journey
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
