// import { motion } from "framer-motion";
// import { useEffect, useRef, useState } from "react";

// const methodologies = [
//   {
//     title: "Biomarker Analysis",
//     description: "Advanced blood and metabolic testing for sharper, smarter health insights",
//     badge: "Free & Paid Tests",
//     visual: "lab"
//   },
//   {
//     title: "Traditional Medicine", 
//     description: "Ayurveda and TCM principles integrated with modern science",
//     badge: "Holistic",
//     visual: "traditional"
//   },
//   {
//     title: "Smart Scheduling",
//     description: "Ziqsy handles test scheduling, tracks results, and updates your health plan with no effort or input needed from you",
//     badge: "Automated", 
//     visual: "scheduling"
//   },
//   {
//     title: "Visual Analysis",
//     description: "Advanced imaging and visual assessment for health pattern recognition", 
//     badge: "AI-Powered",
//     visual: "visual"
//   },
//   {
//     title: "Genetic Profiling",
//     description: "DNA analysis and pharmacogenomics for personalized treatment paths",
//     badge: "Precision Medicine",
//     visual: "genetic"
//   }
// ];

// const benefits = [
//   "No manual tracking or reminders",
//   "Auto-updating plans that fit your schedule",
//   "Goal progress shown with clear scores", 
//   "Effortless test booking and results",
//   "Lifestyle plans adapt automatically"
// ];

// // Visual Components
// const LabVisual = () => (
//   <div className="h-[120px] flex flex-col items-center justify-center relative overflow-hidden bg-white">
//     <div className="absolute inset-0 opacity-30" style={{
//       background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%)',
//       backgroundSize: '20px 20px'
//     }} />
//     <div className="flex gap-2 z-10">
//       {[75, 60, 85, 70, 90].map((height, i) => (
//         <div key={i} className="relative">
//           <div className="w-3 h-10 bg-gray-200 rounded-b-lg relative animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}>
//             <div 
//               className="absolute bottom-0 left-0 right-0 rounded-b-lg transition-all duration-300"
//               style={{ 
//                 height: `${height}%`, 
//                 background: i % 2 === 0 ? '#8db4d8' : i === 1 ? '#9dc1e0' : i === 2 ? '#adc9e4' : '#c1d4e0'
//               }}
//             />
//           </div>
//         </div>
//       ))}
//     </div>
//   </div>
// );

// const TraditionalVisual = () => (
//   <div className="h-[120px] flex flex-col items-center justify-center relative overflow-hidden bg-white">
//     <div className="absolute inset-0 opacity-30" style={{
//       background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%)',
//       backgroundSize: '20px 20px'
//     }} />
//     <div className="w-12 h-12 rounded-full relative z-10 animate-spin mx-auto" style={{
//       background: 'linear-gradient(90deg, #6b9bc7 50%, #8db4d8 50%)',
//       animationDuration: '4s'
//     }}>
//       <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 rounded-full bg-[#8db4d8]" />
//       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/4 h-1/4 rounded-full bg-white" />
//     </div>
//   </div>
// );

// const SchedulingVisual = () => (
//   <div className="h-[120px] flex flex-col items-center justify-center relative overflow-hidden bg-white">
//     <div className="absolute inset-0 opacity-30" style={{
//       background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%)',
//       backgroundSize: '20px 20px'
//     }} />
//     <div className="grid grid-cols-3 gap-1 z-10">
//       {[0, 0.2, 0.4, 0.6, 0.8, 1].map((delay, i) => (
//         <div 
//           key={i}
//           className="w-3 h-3 bg-[#8db4d8] rounded-sm animate-pulse"
//           style={{ animationDelay: `${delay}s`, animationDuration: '1.5s' }}
//         />
//       ))}
//     </div>
//   </div>
// );

// const VisualAnalysisVisual = () => (
//   <div className="h-[120px] flex flex-col items-center justify-center relative overflow-hidden bg-white">
//     <div className="absolute inset-0 opacity-30" style={{
//       background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%)',
//       backgroundSize: '20px 20px'
//     }} />
//     <div className="w-12 h-8 border-2 border-[#8db4d8] rounded-full relative z-10">
//       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#8db4d8] rounded-full" style={{
//         animation: 'scan 2s ease-in-out infinite'
//       }} />
//     </div>
//   </div>
// );

// const GeneticVisual = () => (
//   <div className="h-[120px] flex flex-col items-center justify-center relative overflow-hidden bg-white">
//     <div className="absolute inset-0 opacity-30" style={{
//       background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%)',
//       backgroundSize: '20px 20px'
//     }} />
//     <div className="flex flex-col gap-1 z-10">
//       {[0, 1, 0].map((delay, i) => (
//         <div key={i} className="flex items-center gap-1">
//           <div className="w-2 h-2 rounded-full bg-[#8db4d8] animate-pulse" style={{ animationDelay: `${delay}s`, animationDuration: '2s' }} />
//           <div className="w-5 h-0.5 bg-[#9dc1e0]" />
//           <div className="w-2 h-2 rounded-full bg-[#8db4d8] animate-pulse" style={{ animationDelay: `${1 - delay}s`, animationDuration: '2s' }} />
//         </div>
//       ))}
//     </div>
//   </div>
// );

// const renderVisual = (type: string) => {
//   switch (type) {
//     case 'lab': return <LabVisual />;
//     case 'traditional': return <TraditionalVisual />;
//     case 'scheduling': return <SchedulingVisual />;
//     case 'visual': return <VisualAnalysisVisual />;
//     case 'genetic': return <GeneticVisual />;
//     default: return null;
//   }
// };

// export default function MethodologySection() {
//   const [visibleCards, setVisibleCards] = useState<number[]>([]);
//   const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

//   useEffect(() => {
//     const observerOptions = {
//       threshold: 0.15,
//       rootMargin: '0px 0px -100px 0px'
//     };

//     const observer = new IntersectionObserver((entries) => {
//       const newVisibleIndices: number[] = [];
      
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           const cardIndex = cardRefs.current.indexOf(entry.target as HTMLDivElement);
//           if (cardIndex !== -1) {
//             newVisibleIndices.push(cardIndex);
//           }
//         }
//       });

//       if (newVisibleIndices.length > 0) {
//         setVisibleCards(prev => {
//           const updated = [...new Set([...prev, ...newVisibleIndices])];
//           return updated;
//         });
//       }
//     }, observerOptions);

//     const currentRefs = cardRefs.current.filter(ref => ref !== null);
//     currentRefs.forEach(ref => observer.observe(ref));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section id="methodology" className="full-width-bg section-spacing relative" style={{ background: '#f5f4f2' }}>
//       <div className="container mx-auto px-8 py-16" style={{ maxWidth: '1400px', minHeight: 'calc(100vh - 4rem)' }}>
        
//         {/* Header */}
//         <div className="text-center mb-20">
//           <h1 className="text-3xl md:text-4xl font-light text-[#2c3e50] mb-6">
//             Our Multi-Modal Approach
//           </h1>
//         </div>

//         {/* Cards Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
//           {/* Left Column */}
//           <div className="flex flex-col gap-8">
//             {methodologies.slice(0, 3).map((method, index) => (
//               <motion.div
//                 key={method.title}
//                 ref={el => cardRefs.current[index] = el}
//                 initial={{ opacity: 0, x: -50, y: 20 }}
//                 animate={visibleCards.includes(index) ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -50, y: 20 }}
//                 transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.1 }}
//                 className="bg-white rounded-3xl border border-[#e9ecef] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
//               >
//                 <div 
//                   className="absolute top-0 left-0 right-0 h-px"
//                   style={{ background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)' }}
//                 />
                
//                 {/* Visual Section */}
//                 <div className="-mx-8 -mt-8 mb-0">
//                   {renderVisual(method.visual)}
//                 </div>
                
//                 {/* Divider */}
//                 <div className="border-b border-gray-200 mx-0"></div>
                
//                 <div className="p-8 pt-6">
//                   <div className="flex justify-between items-center mb-4">
//                     <h3 className="text-sm font-semibold text-[#2c3e50]">
//                       {method.title}
//                     </h3>
//                     <span className="text-xs text-[#6c757d] font-normal">
//                       {method.badge}
//                     </span>
//                   </div>
                  
//                   <p className="text-[#6c757d] leading-relaxed text-sm">
//                     {method.description}
//                   </p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>

//           {/* Right Column */}
//           <div className="flex flex-col gap-8 lg:mt-16">
//             {methodologies.slice(3, 5).map((method, index) => (
//               <motion.div
//                 key={method.title}
//                 ref={el => cardRefs.current[index + 3] = el}
//                 initial={{ opacity: 0, x: 50, y: 20 }}
//                 animate={visibleCards.includes(index + 3) ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 50, y: 20 }}
//                 transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: (index + 3) * 0.1 }}
//                 className="bg-white rounded-3xl border border-[#e9ecef] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
//               >
//                 <div 
//                   className="absolute top-0 left-0 right-0 h-px"
//                   style={{ background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)' }}
//                 />
                
//                 {/* Visual Section */}
//                 <div className="-mx-8 -mt-8 mb-0">
//                   {renderVisual(method.visual)}
//                 </div>
                
//                 {/* Divider */}
//                 <div className="border-b border-gray-200 mx-0"></div>
                
//                 <div className="p-8 pt-6">
//                   <div className="flex justify-between items-center mb-4">
//                     <h3 className="text-sm font-semibold text-[#2c3e50]">
//                       {method.title}
//                     </h3>
//                     <span className="text-xs text-[#6c757d] font-normal">
//                       {method.badge}
//                     </span>
//                   </div>
                  
//                   <p className="text-[#6c757d] leading-relaxed text-sm">
//                     {method.description}
//                   </p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>

//         {/* Effortless Health Management Section */}
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.3 }}
//           viewport={{ once: true }}
//           className="bg-white rounded-3xl overflow-hidden border border-[#e9ecef] shadow-sm grid grid-cols-1 lg:grid-cols-[300px_1fr] mt-12"
//         >
//           {/* Header Section */}
//           <div className="bg-[#f5f4f2] flex items-center justify-center p-8 border-r border-[#e9ecef]">
//             <h2 className="text-sm font-semibold text-[#2c3e50] text-center">
//               Effortless Health Management
//             </h2>
//           </div>

//           {/* Content Section */}
//           <div className="bg-white p-8 flex flex-col justify-center">
//             <ul className="space-y-4">
//               {benefits.map((benefit, index) => (
//                 <motion.li
//                   key={benefit}
//                   initial={{ opacity: 0, x: 20 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   transition={{ duration: 0.6, delay: index * 0.1 }}
//                   viewport={{ once: true }}
//                   className="text-[#2c3e50] text-sm pl-6 relative"
//                 >
//                   <span 
//                     className="absolute left-0 text-[#6c757d] text-sm"
//                   >
//                     ●
//                   </span>
//                   {benefit}
//                 </motion.li>
//               ))}
//             </ul>
//           </div>
//         </motion.div>

//       </div>
//     </section>
//   );
// }
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const methodologies = [
  {
    title: "Biomarker Analysis",
    description:
      "Advanced blood and metabolic testing for sharper, smarter health insights.",
    badge: "Free & Paid Tests",
    visual: "/health.jpg",
  },
  {
    title: "Visual Analysis",
    description:
      "Advanced imaging and visual assessment for health pattern recognition.",
    badge: "AI-Powered",
    visual: "/health.jpg",
  },
  {
    title: "Traditional Medicine",
    description:
      "Ayurveda and TCM principles integrated with modern science.",
    badge: "Holistic",
    visual: "/health.jpg",
  },
  {
    title: "Genetic Profiling",
    description:
      "DNA analysis and pharmacogenomics for personalized treatment paths.",
    badge: "Precision Medicine",
    visual: "/health.jpg",
  },
  {
    title: "Smart Scheduling",
    description:
      "Ziqsy handles test scheduling, tracks results, and updates your health plan automatically.",
    badge: "Automated",
    visual: "/health.jpg",
  },
];

// 🔁 reuse your existing visual render logic
const renderVisual = (type: string) => {
  if (type === "/health.jpg") {
    return (
      <img
        src="/health.jpg"
        alt="health"
        className="w-full h-[300px] object-cover"
      />
    );
  }

  return (
    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-sm text-gray-400">
      Visual Placeholder
    </div>
  );
};

export default function MethodologySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#f5f4f2] py-20">
      <div className=" mx-6 space-y-4">
        <h2 className="text-center text-3xl font-light text-[#2c3e50] mb-8">
          Our Multi-Modal Approach
        </h2>

        {methodologies.map((item, index) => {
          const isOpen = activeIndex === index || hoverIndex === index;

          return (
            <motion.div
              key={index}
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
              onClick={() => setActiveIndex(isOpen ? null : index)}
              className={` border cursor-pointer overflow-hidden transition-all duration-300
                ${
                  isOpen
                    ? "bg-[#2f4b6f] border-[#2f4b6f]"
                    : "bg-white border-gray-200"
                }
              `}
            >
              {/* Header */}
              <div className="flex justify-between items-center px-6 py-4 mx-20">
                <h3
                  className={`text-base font-medium ${
                    isOpen ? "text-white" : "text-[#2c3e50]"
                  }`}
                >
                  {item.title}
                </h3>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs px-3 py-1 rounded-full
                      ${
                        isOpen
                          ? "bg-white/20 text-white"
                          : "bg-gray-100 text-gray-600"
                      }
                    `}
                  >
                    {item.badge}
                  </span>

                  <span
                    className={`text-lg font-light ${
                      isOpen ? "text-white" : "text-gray-400"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </div>
              </div>

              {/* Expandable content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="px-6 pb-6"
                  >
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                      {/* Text */}
                      <div className="flex-1">
                        <p className="text-white/80 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Visual */}
                      <div className="flex-1 rounded-xl overflow-hidden bg-white">
                        {renderVisual(item.visual)}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
