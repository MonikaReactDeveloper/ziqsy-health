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
        background: '#f5f4f2',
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
            background: 'white',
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
          

        </motion.div>

        {/* Right Half - Quote and Description */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="w-[55.5%] flex flex-col justify-center items-start p-[6vw_5vw] text-left relative overflow-hidden cursor-pointer group why-ziqsy-card why-ziqsy-right"
          style={{
            background: 'white',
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