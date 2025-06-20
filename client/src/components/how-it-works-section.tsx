import { motion } from "framer-motion";
import { Upload, Brain, TrendingUp, Target } from "lucide-react";

const steps = [
  {
    id: 1,
    icon: Upload,
    title: "Upload Your Complete Health Profile",
    description: "Blood work, DNA, wearables, appearance photos, lifestyle data — Ziqsy creates your comprehensive health intelligence baseline."
  },
  {
    id: 2,
    icon: Brain,
    title: "Get Your Adaptive Intelligence Plan",
    description: "AI combines modern science with 5,000 years of traditional wisdom — creating personalized protocols across fitness, nutrition, beauty, longevity."
  },
  {
    id: 3,
    icon: TrendingUp,
    title: "Continuously Evolve & Optimize",
    description: "Your plan adapts in real-time based on progress, new data, and changing goals. Measurable improvements with predictive insights."
  },
  {
    id: 4,
    icon: Target,
    title: "AI Recommends Your Next Optimization",
    description: "No more guessing. AI predicts optimal next tests, interventions & timing — maximizing results and continuous improvement."
  }
];

export default function HowItWorksSection() {
  return (
    <section 
      id="how-it-works" 
      className="full-width-bg py-20" // Adjusted padding
      style={{ background: '#f5f4f2' }}
    >
      <div className="container mx-auto px-4 max-w-7xl"> {/* Adjusted container for better responsiveness */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-light mb-4 md:mb-6" style={{ color: '#000000' }}>
            How It Works
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto">

          {/* Step Cards in a flexible layout */}
          <div className="flex flex-col md:flex-row justify-center items-stretch gap-8"> {/* Changed to flexbox for dynamic layout */}
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 50 }} // Increased y for more noticeable slide-in
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }} // Adjusted transition for smoother, staggered effect
                viewport={{ once: true, amount: 0.5 }} // Trigger when 50% in view
                className="relative flex-1 min-w-[280px] max-w-[320px]" // Added flex sizing for responsiveness
                whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }} // Hover effect for card
              >
                <div className="bg-white rounded-xl p-6 shadow-lg transition-all border-0 h-full flex flex-col items-center text-center"> {/* Changed to rounded-xl, shadow-lg, added flex for centering content */}
                  {/* Step Icon */}
                  <motion.div // Wrapped icon div in motion.div for hover effect
                    className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4" 
                    whileHover={{ rotate: 10, scale: 1.1 }} // Hover effect for icon
                  >
                    <step.icon className="w-8 h-8 text-primary" /> 
                  </motion.div>

                  {/* Step Number */}
                  <div className="flex items-center justify-center w-8 h-8 rounded-full mb-4" style={{ backgroundColor: '#b8b8b8' }}>
                    <span className="text-white font-semibold text-sm">{step.id}</span>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-black mb-3"> {/* Adjusted font weight */}
                    {step.title}
                  </h3>
                  <p className="text-sm font-light text-gray-700 leading-relaxed"> {/* Adjusted text color */}
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}