// import { Play } from "lucide-react";
// import { motion } from "framer-motion";
// import heroVideo from "@assets/171116-844787898_small (online-video-cutter.com)_1749825677434.mp4";

// export default function HeroSection() {
//   const scrollToSection = (sectionId: string) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   return (
//     <section 
//       id="hero"
//       className="full-width-bg section-spacing min-h-screen relative overflow-hidden"
//     >
//       <video
//         className="absolute inset-0 w-full h-full object-cover"
//         style={{
//           transform: 'scale(1.05)'
//         }}
//         autoPlay
//         muted
//         loop
//         playsInline
//       >
//         <source src={heroVideo} type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>

//       {/* Pink overlay */}
//       <div 
//         className="absolute inset-0 w-full h-full"
//         style={{
//           background: 'rgba(255, 192, 203, 0.15)',
//           mixBlendMode: 'multiply'
//         }}
//       />


//       {/* Quote - responsive positioning */}
//       <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 z-20 max-w-[90vw] sm:max-w-[400px] md:max-w-[450px] lg:max-w-[500px] text-right">
//         <blockquote 
//           className="leading-relaxed italic"
//           style={{
//             fontSize: 'clamp(0.75rem, 2vw, 1rem)',
//             color: '#ffffff',
//             textShadow: '1px 1px 4px rgba(0,0,0,0.8)',
//             fontWeight: '300',
//             fontFamily: 'Georgia, "Times New Roman", serif',
//             lineHeight: '1.4',
//             fontStyle: 'italic'
//           }}
//         >
//           "Continuously optimize your entire body - biomarkers, DNA, appearance, nutrition, fitness, therapies & beauty, with an adaptive plan that evolves as you do"
//         </blockquote>
//       </div>

//       <div className="absolute left-4 md:left-8 z-10 max-w-2xl" style={{ top: '25vh' }}>
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <h1 
//           className="text-3xl md:text-4xl lg:text-5xl leading-tight text-left"
//           style={{ 
//             color: '#ffffff', 
//             marginBottom: '1.5rem', 
//             textShadow: '2px 2px 8px rgba(0,0,0,0.8)',
//             fontWeight: '200',
//             fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
//             letterSpacing: '-0.025em'
//           }}
//         >
//           The World's First AI-Powered Personal Health Intelligence System
//         </h1>
//         </motion.div>
//       </div>
//     </section>
//   );
// }
import { motion } from "framer-motion";
import heroImage from '/health.jpg';
export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Background Video */}
    <img
  src={heroImage}
  alt="ZIQSY hero background"
  className="absolute inset-0 w-full h-full object-cover scale-105"
/>


      {/* Blue Gradient Overlay (KEY PART) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1f3b5b]/80 via-[#1f3b5b]/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto  mt-6 lg:px-8 min-h-screen flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h1
            className="text-white font-light leading-tight"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              letterSpacing: "-0.02em",
            }}
          >
            The World's First AI-Powered Personal Health Intelligence System
          </h1>

          <p
            className="mt-6 text-white/90 font-light leading-relaxed"
            style={{
              fontSize: "clamp(0.95rem, 1.4vw, 1.1rem)",
              maxWidth: "38rem",
            }}
          >
            Continuously optimize your entire body – biomarkers, DNA,
            appearance, nutrition, fitness, therapies & beauty, with an
            adaptive plan that evolves as you do.
          </p>

          {/* CTA */}
          <button
            className="
              mt-8
              inline-flex
              items-center
              gap-2
              border
              border-white/70
              px-6
              py-3
              text-sm
              font-medium
              text-white
              hover:bg-white
              hover:text-[#1f3b5b]
              transition-all
            "
          >
            DISCOVER ZIQSY →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
