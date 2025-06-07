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
    <section className="section" style={{ backgroundColor: '#ffffff' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
          style={{ maxWidth: '720px', margin: '0 auto' }}
        >
          <h1 style={{ marginBottom: 'var(--space-lg)' }}>
            Wellness that adapts to your life
          </h1>
          <p style={{ 
            fontSize: '18px',
            lineHeight: '1.6',
            color: '#737373',
            marginBottom: 'var(--space-3xl)',
            maxWidth: '580px',
            margin: '0 auto var(--space-3xl) auto'
          }}>
            Personalized health insights and adaptive plans that seamlessly integrate with your daily routine for sustainable wellness outcomes.
          </p>
          <div>
            <button 
              onClick={() => scrollToSection("early-access")}
              className="btn btn-primary"
            >
              Get Started
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
