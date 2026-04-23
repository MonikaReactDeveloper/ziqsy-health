// import { motion } from "framer-motion";
// import { Upload, Brain, TrendingUp, Target } from "lucide-react";

// const steps = [
//   {
//     id: 1,
//     icon: Upload,
//     title: "Upload Your Complete Health Profile",
//     description: "Blood work, DNA, wearables, appearance photos, lifestyle data — Ziqsy creates your comprehensive health intelligence baseline."
//   },
//   {
//     id: 2,
//     icon: Brain,
//     title: "Get Your Adaptive Intelligence Plan",
//     description: "AI combines modern science with 5,000 years of traditional wisdom — creating personalized protocols across fitness, nutrition, beauty, longevity."
//   },
//   {
//     id: 3,
//     icon: TrendingUp,
//     title: "Continuously Evolve & Optimize",
//     description: "Your plan adapts in real-time based on progress, new data, and changing goals. Measurable improvements with predictive insights."
//   },
//   {
//     id: 4,
//     icon: Target,
//     title: "AI Recommends Your Next Optimization",
//     description: "No more guessing. AI predicts optimal next tests, interventions & timing — maximizing results and continuous improvement."
//   }
// ];

// export default function HowItWorksSection() {
//   return (
//     <section 
//       id="how-it-works" 
//       className="full-width-bg section-spacing py-20" 
//       style={{ background: '#f5f4f2' }}
//     >
//       <div className="container mx-auto px-4 max-w-7xl">
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-3xl md:text-4xl font-light mb-4 md:mb-6" style={{ color: '#000000' }}>
//             How It Works
//           </h2>
//         </motion.div>

//         <div className="max-w-6xl mx-auto">

//           {/* Step Cards in Flexible Layout */}
//           <div className="flex flex-col md:flex-row justify-center items-stretch gap-8">
//             {steps.map((step, index) => (
//               <motion.div
//                 key={step.id}
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
//                 viewport={{ once: true, amount: 0.5 }}
//                 className="relative flex-1 min-w-[280px] max-w-[320px]"
//                 whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
//               >
//                 <div className="bg-white rounded-xl p-6 shadow-lg transition-all border-0 h-full flex flex-col items-center text-center">
//                   {/* Step Icon with Hover Animation */}
//                   <motion.div 
//                     className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4" 
//                     whileHover={{ rotate: 10, scale: 1.1 }}
//                     transition={{ duration: 0.3 }}
//                   >
//                     <step.icon className="w-8 h-8 text-primary" />
//                   </motion.div>

//                   {/* Step Number */}
//                   <div className="flex items-center justify-center w-8 h-8 rounded-full mb-4" style={{ backgroundColor: '#b8b8b8' }}>
//                     <span className="text-white font-semibold text-sm">{step.id}</span>
//                   </div>

//                   {/* Content */}
//                   <h3 className="text-lg font-semibold text-black mb-3">
//                     {step.title}
//                   </h3>
//                   <p className="text-sm font-light text-gray-700 leading-relaxed">
//                     {step.description}
//                   </p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }

// import { motion } from "framer-motion";

// const steps = [
//   {
//     id: 1,
//     title: "Upload Your Complete Health Profile",
//     description:
//       "Blood work, DNA, wearables, appearance photos, lifestyle data — Ziqsy creates your comprehensive health intelligence baseline.",
//     bg: "#f1f1f1",
//     rotate: "rotate(0deg)",
//   },
//   {
//     id: 2,
//     title: "Get Your Adaptive Intelligence Plan",
//     description:
//       "AI combines modern science with 5,000 years of traditional wisdom — creating personalized protocols across fitness, nutrition, beauty, longevity.",
//     bg: "#fde7a1",
//     rotate: "rotate(-10deg)",
//   },
//   {
//     id: 3,
//     title: "Continuously Evolve & Optimize",
//     description:
//       "Your plan adapts in real-time based on progress, new data, and changing goals. Measurable improvements with predictive insights.",
//     bg: "#f1f1f1",
//     rotate: "rotate(0deg)",
//   },
//   {
//     id: 4,
//     title: "AI Recommends Your Next Optimization",
//     description:
//       "No more guessing. AI predicts optimal next tests, interventions & timing — maximizing results and continuous improvement.",
//     bg: "#fde7a1",
//     rotate: "rotate(0deg)",
//   },
// ];

// export default function HowItWorksSection() {
//   return (
//     <section className="bg-white py-28">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Heading */}
//         <h2
//           className="text-center mb-24"
//           style={{
//             fontSize: "34px",
//             fontWeight: 300,
//             color: "#1f2a6d",
//           }}
//         >
//           How it works ?
//         </h2>

//         {/* Cards wrapper */}
//         <div className="relative flex flex-col lg:flex-row items-center justify-center gap-[36px]">
//           {/* Connector line (between card 2 and 3) */}
//           <div
//             className="hidden lg:block absolute"
//             style={{
//               width: "70px",
//               height: "2px",
//               background: "#f5d88a",
//               left: "50%",
//               top: "55%",
//               transform: "translateX(-50%)",
//             }}
//           />

//           {steps.map((step, index) => (
//             <motion.div
//               key={step.id}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//               viewport={{ once: true }}
//               style={{
//                 width: "240px",
//                 height: "360px",
//                 background: step.bg,
//                 borderRadius: "24px",
//                 padding: "22px",
//                 transform: step.rotate,
//               }}
//               className="flex flex-col justify-between"
//             >
//               {/* Step number */}
//               <div
//                 style={{
//                   width: "38px",
//                   height: "38px",
//                   borderRadius: "50%",
//                   background: "#ffffff",
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   fontSize: "13px",
//                   fontWeight: 600,
//                 }}
//               >
//                 {step.id}
//               </div>

//               {/* Content */}
//               <div>
//                 <h3
//                   style={{
//                     fontSize: "14px",
//                     fontWeight: 600,
//                     lineHeight: "1.35",
//                     marginBottom: "10px",
//                   }}
//                 >
//                   {step.title}
//                 </h3>
//                 <p
//                   style={{
//                     fontSize: "12.5px",
//                     lineHeight: "1.6",
//                     color: "#666",
//                   }}
//                 >
//                   {step.description}
//                 </p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
import { motion } from "framer-motion";

const steps = [
  {
    id: 1,
    title: "Upload Your\nComplete Health\nProfile",
    description:
      "Blood work, DNA, wearables,\nappearance photos, lifestyle\ndata — Ziqsy creates your\ncomprehensive health\nintelligence baseline.",
    bg: "#f3f3f3",
    rotate: "rotate(0deg)",
  },
  {
    id: 2,
    title: "Get Your Adaptive\nIntelligence Plan",
    description:
      "AI combines modern science\nwith 5,000 years of traditional\nwisdom — creating personalized\nprotocols across fitness,\nnutrition, beauty, longevity.",
    bg: "#fde7a1",
    rotate: "rotate(-45deg)",
  },
  {
    id: 3,
    title: "Continuously Evolve\n& Optimize",
    description:
      "Your plan adapts in real-time\nbased on progress, new data,\nand changing goals.\nMeasurable improvements\nwith predictive insights.",
    bg: "#f3f3f3",
    rotate: "rotate(0deg)",
  },
  {
    id: 4,
    title: "AI Recommends\nYour Next\nOptimization",
    description:
      "No more guessing. AI predicts\noptimal next tests,\ninterventions & timing —\nmaximizing results and\ncontinuous improvement.",
    bg: "#fde7a1",
    rotate: "rotate(0deg)",
  },
];

export default function HowItWorksSection() {
  return (
     <section className="bg-white py-10 md:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <img
          src="/Content.png"
          alt="content"
          className="w-full h-auto object-contain"
        />
      </div>
  
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <h2
          className="text-center mb-16 md:mb-20"
          style={{
            fontSize: "34px",
            fontWeight: 400,
            color: "#1f2a6d",
          }}
        >
          How it works ?
        </h2>

      
        <div className="relative flex flex-col lg:flex-row items-center justify-center gap-10">
    
          <div
            className="hidden lg:block absolute"
            style={{
              width: "55px",
              height: "2px",
              background: "#f5d88a",
              left: "50%",
              top: "55%",
              transform: "translateX(-50%)",
            }}
          />

          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="flex flex-col justify-between"
              style={{
                width: "210px",
                height: "300px",
                background: step.bg,
                borderRadius: "22px",
                padding: "18px",
                transform: step.rotate,
                boxShadow: "0px 6px 20px rgba(0,0,0,0.08)",
              }}
            >
              
              <div
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  background: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#111",
                  boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
                }}
              >
                {step.id}
              </div>

              <div>
                <h3
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    lineHeight: "1.4",
                    marginBottom: "10px",
                    whiteSpace: "pre-line",
                    color: "#111",
                  }}
                >
                  {step.title}
                </h3>

                <p
                  style={{
                    fontSize: "11px",
                    lineHeight: "1.6",
                    color: "#555",
                    whiteSpace: "pre-line",
                  }}
                >
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="lg:hidden flex justify-center mt-10">
          <div
            style={{
              width: "80px",
              height: "2px",
              background: "#f5d88a",
            }}
          />
        </div>
      </div>

  
      <style jsx>{`
        @media (max-width: 1024px) {
          .flex-col > div {
            transform: rotate(0deg) !important;
          }
        }
      `}</style> */}
    </section>
  );
}