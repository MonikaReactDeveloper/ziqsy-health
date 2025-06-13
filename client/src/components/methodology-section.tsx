import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TestTube, Eye, Leaf, Dna, Calendar } from "lucide-react";

const methodologies = [
  {
    icon: TestTube,
    title: "Biomarker Analysis",
    description: "Advanced blood and metabolic testing for sharper, smarter health insights",
    badge: "Free & Paid Tests"
  },
  {
    icon: Leaf,
    title: "Traditional Medicine",
    description: "Ayurveda and TCM principles integrated with modern science",
    badge: "Holistic"
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Ziqsy handles test scheduling, tracks results, and updates your health plan with no effort or input needed from you",
    badge: "Automated"
  },
  {
    icon: Eye,
    title: "Visual Analysis", 
    description: "Advanced imaging and visual assessment for health pattern recognition",
    badge: "AI-Powered"
  },
  {
    icon: Dna,
    title: "Genetic Profiling",
    description: "DNA analysis and pharmacogenomics for personalized treatment paths", 
    badge: "Precision Medicine"
  }
];

const benefits = [
  "No manual tracking or reminders",
  "Auto-updating plans that fit your schedule", 
  "Goal progress shown with clear scores",
  "Effortless test booking and results",
  "Lifestyle plans adapt automatically"
];

export default function MethodologySection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cardIndex = cardRefs.current.indexOf(entry.target as HTMLDivElement);
          if (cardIndex !== -1 && !visibleCards.includes(cardIndex)) {
            setTimeout(() => {
              setVisibleCards(prev => [...prev, cardIndex]);
            }, cardIndex * 200);
          }
        }
      });
    }, observerOptions);

    cardRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [visibleCards]);

  return (
    <section id="methodology" className="full-width-bg section-spacing relative" style={{ background: '#f8f9fa' }}>
      <div className="container mx-auto px-8 py-16" style={{ maxWidth: '1400px', minHeight: 'calc(100vh - 4rem)' }}>
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-light text-[#2c3e50] mb-6">
            Our Multi-Modal Approach
          </h1>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Left Column */}
          <div className="flex flex-col gap-8">
            {methodologies.slice(0, 3).map((method, index) => (
              <motion.div
                key={method.title}
                ref={el => cardRefs.current[index] = el}
                initial={{ opacity: 0, x: -100 }}
                animate={visibleCards.includes(index) ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-white rounded-3xl p-8 border border-[#e9ecef] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
              >
                <div 
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)' }}
                />
                
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <method.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#2c3e50]">
                      {method.title}
                    </h3>
                  </div>
                  <span className="text-sm text-[#6c757d] font-normal">
                    {method.badge}
                  </span>
                </div>
                
                <p className="text-[#6c757d] leading-relaxed text-[0.95rem]">
                  {method.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-8 lg:mt-16">
            {methodologies.slice(3, 5).map((method, index) => (
              <motion.div
                key={method.title}
                ref={el => cardRefs.current[index + 3] = el}
                initial={{ opacity: 0, x: 100 }}
                animate={visibleCards.includes(index + 3) ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-white rounded-3xl p-8 border border-[#e9ecef] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
              >
                <div 
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)' }}
                />
                
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <method.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#2c3e50]">
                      {method.title}
                    </h3>
                  </div>
                  <span className="text-sm text-[#6c757d] font-normal">
                    {method.badge}
                  </span>
                </div>
                
                <p className="text-[#6c757d] leading-relaxed text-[0.95rem]">
                  {method.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Effortless Health Management Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl overflow-hidden border border-[#e9ecef] shadow-sm grid grid-cols-1 lg:grid-cols-[300px_1fr] mt-12"
        >
          {/* Header Section */}
          <div className="bg-[#f8f9fa] flex items-center justify-center p-8 border-r border-[#e9ecef]">
            <h2 className="text-2xl font-semibold text-[#2c3e50] text-center">
              Effortless Health Management
            </h2>
          </div>

          {/* Content Section */}
          <div className="bg-white p-8 flex flex-col justify-center">
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-[#2c3e50] text-base pl-6 relative"
                >
                  <span 
                    className="absolute left-0 text-[#6c757d] text-xl"
                    style={{ fontSize: '1.2rem' }}
                  >
                    ●
                  </span>
                  {benefit}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

      </div>
    </section>
  );
}