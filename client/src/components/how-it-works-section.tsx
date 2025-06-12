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
      className="full-width-bg section-spacing" 
      style={{ background: '#f5f4f2' }}
    >
      <div className="container">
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
          
          {/* Perfect Circular Icon Layout */}
          <div className="relative w-[500px] h-[500px] mx-auto mb-16">
            
            {/* Central "How It Works" text */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-10">
              <h3 className="text-2xl md:text-3xl font-light" style={{ color: '#000000' }}>
                How It Works
              </h3>
            </div>

            {/* Curved connecting lines between icons */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 500">
              {/* Main circle path */}
              <circle
                cx="250"
                cy="250"
                r="180"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeDasharray="8,8"
                className="opacity-30"
              />
              
              {/* Curved connecting lines between each step */}
              {[0, 1, 2, 3].map((index) => {
                const startAngle = index * 90 - 90; // Start from top (0°)
                const endAngle = (index + 1) * 90 - 90;
                
                const radius = 180;
                const centerX = 250;
                const centerY = 250;
                
                const startX = centerX + radius * Math.cos((startAngle * Math.PI) / 180);
                const startY = centerY + radius * Math.sin((startAngle * Math.PI) / 180);
                const endX = centerX + radius * Math.cos((endAngle * Math.PI) / 180);
                const endY = centerY + radius * Math.sin((endAngle * Math.PI) / 180);
                
                // Calculate control points for smooth curve
                const midAngle = (startAngle + endAngle) / 2;
                const controlRadius = radius + 20;
                const controlX = centerX + controlRadius * Math.cos((midAngle * Math.PI) / 180);
                const controlY = centerY + controlRadius * Math.sin((midAngle * Math.PI) / 180);
                
                return (
                  <path
                    key={index}
                    d={`M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`}
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="2"
                    className="opacity-20"
                  />
                );
              })}
            </svg>

            {/* Icons positioned exactly at circle intersections */}
            {steps.map((step, index) => {
              const angle = index * 90; // 0°, 90°, 180°, 270° (starting from right, going clockwise)
              const radius = 180; // Same radius as the dotted circle
              const centerX = 250;
              const centerY = 250;
              
              // Calculate exact position on the dotted circle
              // Convert to percentage for responsive positioning
              const x = (centerX + radius * Math.cos((angle * Math.PI) / 180)) / 500 * 100;
              const y = (centerY + radius * Math.sin((angle * Math.PI) / 180)) / 500 * 100;
              
              const IconComponent = step.icon;
              
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                  }}
                >
                  <div className="w-20 h-20 bg-white rounded-full shadow-xl flex items-center justify-center relative hover:shadow-2xl transition-all duration-300 border-2 border-primary/10 hover:border-primary/30">
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                      <IconComponent className="w-7 h-7 text-primary" />
                    </div>
                    <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm">{step.id}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}

          </div>

          {/* Step Content Cards Below */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-all border-0 h-full">
                  {/* Step Number */}
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4 mx-auto">
                    <span className="text-primary font-semibold text-lg">{step.id}</span>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg font-light text-center mb-3 text-black">
                    {step.title}
                  </h3>
                  <p className="text-sm font-light text-black text-center leading-relaxed">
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