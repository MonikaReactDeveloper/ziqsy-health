import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const methodologies = [
  {
    title: "Biomarker Analysis",
    description: "Advanced blood and metabolic testing for sharper, smarter health insights",
    badge: "Free & Paid Tests",
    visual: "lab"
  },
  {
    title: "Traditional Medicine", 
    description: "Ayurveda and TCM principles integrated with modern science",
    badge: "Holistic",
    visual: "traditional"
  },
  {
    title: "Smart Scheduling",
    description: "Ziqsy handles test scheduling, tracks results, and updates your health plan with no effort or input needed from you",
    badge: "Automated", 
    visual: "scheduling"
  },
  {
    title: "Visual Analysis",
    description: "Advanced imaging and visual assessment for health pattern recognition", 
    badge: "AI-Powered",
    visual: "visual"
  },
  {
    title: "Genetic Profiling",
    description: "DNA analysis and pharmacogenomics for personalized treatment paths",
    badge: "Precision Medicine",
    visual: "genetic"
  }
];

const benefits = [
  "No manual tracking or reminders",
  "Auto-updating plans that fit your schedule",
  "Goal progress shown with clear scores", 
  "Effortless test booking and results",
  "Lifestyle plans adapt automatically"
];

// Visual Components
const LabVisual = () => (
  <div className="h-45 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#d4b896] to-[#c7a882]">
    <div className="absolute inset-0 opacity-30" style={{
      background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%)',
      backgroundSize: '20px 20px'
    }} />
    <div className="flex gap-2 mb-4 z-10">
      {[75, 60, 85, 70, 90].map((height, i) => (
        <div key={i} className="relative">
          <div className="w-3 h-10 bg-white/90 rounded-b-lg relative animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}>
            <div 
              className="absolute bottom-0 left-0 right-0 rounded-b-lg transition-all duration-300"
              style={{ 
                height: `${height}%`, 
                background: i % 2 === 0 ? '#a68b5b' : i === 1 ? '#b8956d' : '#c7a882'
              }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const TraditionalVisual = () => (
  <div className="h-45 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#d4b896] to-[#c7a882]">
    <div className="absolute inset-0 opacity-30" style={{
      background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%)',
      backgroundSize: '20px 20px'
    }} />
    <div className="w-15 h-15 rounded-full relative mb-4 z-10 animate-spin" style={{
      background: 'linear-gradient(90deg, rgba(255,255,255,0.9) 50%, rgba(166,139,91,0.8) 50%)',
      animationDuration: '4s'
    }}>
      <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 rounded-full bg-[#a68b5b]/80" />
      <div className="absolute top-3/8 left-3/8 w-1/4 h-1/4 rounded-full bg-white/90" />
    </div>
  </div>
);

const SchedulingVisual = () => (
  <div className="h-45 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#d4b896] to-[#c7a882]">
    <div className="absolute inset-0 opacity-30" style={{
      background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%)',
      backgroundSize: '20px 20px'
    }} />
    <div className="grid grid-cols-3 gap-1 mb-4 z-10">
      {[0, 0.2, 0.4, 0.6, 0.8, 1].map((delay, i) => (
        <div 
          key={i}
          className="w-3 h-3 bg-white/90 rounded-sm animate-pulse"
          style={{ animationDelay: `${delay}s`, animationDuration: '1.5s' }}
        />
      ))}
    </div>
  </div>
);

const VisualAnalysisVisual = () => (
  <div className="h-45 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#d4b896] to-[#c7a882]">
    <div className="absolute inset-0 opacity-30" style={{
      background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%)',
      backgroundSize: '20px 20px'
    }} />
    <div className="w-12 h-8 border-3 border-white/90 rounded-full relative mb-4 z-10">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white/90 rounded-full animate-pulse" style={{
        animation: 'scan 2s ease-in-out infinite'
      }} />
    </div>
  </div>
);

const GeneticVisual = () => (
  <div className="h-45 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#d4b896] to-[#c7a882]">
    <div className="absolute inset-0 opacity-30" style={{
      background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%)',
      backgroundSize: '20px 20px'
    }} />
    <div className="flex flex-col gap-1 mb-4 z-10">
      {[0, 1, 0].map((delay, i) => (
        <div key={i} className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-white/90 animate-pulse" style={{ animationDelay: `${delay}s`, animationDuration: '2s' }} />
          <div className="w-5 h-0.5 bg-white/60" />
          <div className="w-2 h-2 rounded-full bg-white/90 animate-pulse" style={{ animationDelay: `${1 - delay}s`, animationDuration: '2s' }} />
        </div>
      ))}
    </div>
  </div>
);

const renderVisual = (type: string) => {
  switch (type) {
    case 'lab': return <LabVisual />;
    case 'traditional': return <TraditionalVisual />;
    case 'scheduling': return <SchedulingVisual />;
    case 'visual': return <VisualAnalysisVisual />;
    case 'genetic': return <GeneticVisual />;
    default: return null;
  }
};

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
    <>
      <style jsx>{`
        @keyframes scan {
          0%, 100% { transform: translate(-50%, -50%) translateX(-15px); }
          50% { transform: translate(-50%, -50%) translateX(15px); }
        }
      `}</style>
      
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
                  className="bg-white rounded-3xl border border-[#e9ecef] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
                >
                  <div 
                    className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)' }}
                  />
                  
                  {/* Visual Section */}
                  <div className="-m-8 mb-6">
                    {renderVisual(method.visual)}
                  </div>
                  
                  <div className="p-8 pt-0">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-semibold text-[#2c3e50]">
                        {method.title}
                      </h3>
                      <span className="text-sm text-[#6c757d] font-normal">
                        {method.badge}
                      </span>
                    </div>
                    
                    <p className="text-[#6c757d] leading-relaxed text-[0.95rem]">
                      {method.description}
                    </p>
                  </div>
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
                  className="bg-white rounded-3xl border border-[#e9ecef] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
                >
                  <div 
                    className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)' }}
                  />
                  
                  {/* Visual Section */}
                  <div className="-m-8 mb-6">
                    {renderVisual(method.visual)}
                  </div>
                  
                  <div className="p-8 pt-0">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-semibold text-[#2c3e50]">
                        {method.title}
                      </h3>
                      <span className="text-sm text-[#6c757d] font-normal">
                        {method.badge}
                      </span>
                    </div>
                    
                    <p className="text-[#6c757d] leading-relaxed text-[0.95rem]">
                      {method.description}
                    </p>
                  </div>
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
    </>
  );
}