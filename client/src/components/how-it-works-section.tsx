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
          
          {/* Circular Icon Layout */}
          <div className="relative h-[400px] mb-16">
            
            {/* Central "How It Works" text */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
              <h3 className="text-2xl md:text-3xl font-light" style={{ color: '#000000' }}>
                How It Works
              </h3>
            </div>

            {/* Icon 1 - Top */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0 * 0.1 }}
              viewport={{ once: true }}
              className="absolute top-[8%] left-1/2 transform -translate-x-1/2"
            >
              <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center relative">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Upload className="w-6 h-6 text-primary" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">1</span>
                </div>
              </div>
            </motion.div>

            {/* Icon 2 - Right */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1 * 0.1 }}
              viewport={{ once: true }}
              className="absolute top-1/2 right-[12%] transform -translate-y-1/2"
            >
              <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center relative">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">2</span>
                </div>
              </div>
            </motion.div>

            {/* Icon 3 - Bottom */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 2 * 0.1 }}
              viewport={{ once: true }}
              className="absolute bottom-[8%] left-1/2 transform -translate-x-1/2"
            >
              <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center relative">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">3</span>
                </div>
              </div>
            </motion.div>

            {/* Icon 4 - Left */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 3 * 0.1 }}
              viewport={{ once: true }}
              className="absolute top-1/2 left-[12%] transform -translate-y-1/2"
            >
              <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center relative">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">4</span>
                </div>
              </div>
            </motion.div>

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