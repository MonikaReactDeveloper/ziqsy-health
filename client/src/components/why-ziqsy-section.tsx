import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function WhyZiqsySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="full-width-bg section-spacing relative min-h-screen"
      style={{ 
        background: 'linear-gradient(135deg, #f5f2ef 0%, #ede6df 100%)',
        padding: '3vw'
      }}
    >
      <div className="flex min-h-[80vh] w-full max-w-none gap-[2.5vw] relative why-ziqsy-container">
        
        {/* Left Half - Why Ziqsy? */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-[42%] flex justify-center items-center p-[6vw_4vw] relative overflow-hidden cursor-pointer group why-ziqsy-card why-ziqsy-left"
          style={{
            background: 'rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(10px)',
            borderRadius: '25px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          {/* Floating background effect */}
          <div 
            className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] pointer-events-none group-hover:opacity-80 transition-opacity duration-300 why-ziqsy-float"
            style={{
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)'
            }}
          />
          
          <h1 
            className="text-center transition-all duration-300 group-hover:scale-105 z-10 relative"
            style={{
              fontSize: 'clamp(3rem, 5vw, 4.5rem)',
              fontWeight: 400,
              color: '#000000',
              lineHeight: 0.9,
              letterSpacing: '-2px',
              textShadow: '0 4px 8px rgba(0, 0, 0, 0.15)'
            }}
          >
            Why Ziqsy?
          </h1>
        </motion.div>

        {/* Right Half - Quote and Description */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="w-[55.5%] flex flex-col justify-center items-start p-[6vw_5vw] text-left relative overflow-hidden cursor-pointer group why-ziqsy-card why-ziqsy-right"
          style={{
            background: 'rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(10px)',
            borderRadius: '25px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          {/* Floating background effect */}
          <div 
            className="absolute -top-1/2 -right-1/2 w-[200%] h-[200%] pointer-events-none group-hover:opacity-80 transition-opacity duration-300 why-ziqsy-float-reverse"
            style={{
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)'
            }}
          />

          <motion.blockquote
            initial={{ opacity: 0, x: 100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
            className="mb-[clamp(4rem,6vw,5rem)] max-w-full transition-all duration-300 group-hover:translate-x-[10px] z-10 relative"
            style={{
              fontSize: 'clamp(1.1rem, 1.5vw, 1.25rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              color: '#000000',
              lineHeight: 1.4,
              letterSpacing: '0.5px'
            }}
          >
            "Stop settling for "okay" health when you could be unstoppable.<br />
            Because your health journey should be as extraordinary as you are."
          </motion.blockquote>

          <motion.p
            initial={{ opacity: 0, x: 100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut", delay: 0.9 }}
            className="max-w-full transition-all duration-300 group-hover:translate-x-[10px] group-hover:text-[#2d3748] z-10 relative"
            style={{
              fontSize: 'clamp(1rem, 1.3vw, 1.125rem)',
              fontWeight: 400,
              color: '#4a5568',
              lineHeight: 1.7
            }}
          >
            While others focus on symptoms, Ziqsy optimizes everything—your energy, skin, mind, and longevity. We unite modern science with ancient wisdom, factor in your DNA and heritage, and automate the complexity so you can focus on living your best life.
          </motion.p>
        </motion.div>

        {/* Divider line */}
        <div 
          className="absolute top-1/2 left-[42%] transform -translate-y-1/2 w-[2px] h-[60%] z-10 transition-all duration-300 hover:w-[3px]"
          style={{
            background: 'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.3), transparent)'
          }}
        />

        {/* Decorative circle */}
        <div 
          className="absolute top-[20%] right-[15%] w-[120px] h-[120px] rounded-full z-0 transition-all duration-400 hover:scale-110"
          style={{
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)'
          }}
        />
      </div>


    </section>
  );
}