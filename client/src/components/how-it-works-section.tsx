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

        <div className="max-w-5xl mx-auto">
          <div className="relative h-[700px] lg:h-[800px]">
            


            {/* Step positioned in circle - Step 1 (Top) */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0 * 0.1 }}
              viewport={{ once: true }}
              className="absolute top-[5%] left-1/2 transform -translate-x-1/2"
            >
              <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-all border-0 w-64">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4 mx-auto">
                  <span className="text-primary font-semibold text-lg">1</span>
                </div>
                <div className="flex items-center justify-center mb-4">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-light text-center mb-3 text-black">
                  Upload Your Complete Health Profile
                </h3>
                <p className="text-sm font-light text-black text-center leading-relaxed">
                  Blood work, DNA, wearables, appearance photos, lifestyle data — Ziqsy creates your comprehensive health intelligence baseline.
                </p>
              </div>
            </motion.div>

            {/* Step 2 (Right) */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1 * 0.1 }}
              viewport={{ once: true }}
              className="absolute top-1/2 right-[5%] transform -translate-y-1/2"
            >
              <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-all border-0 w-64">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4 mx-auto">
                  <span className="text-primary font-semibold text-lg">2</span>
                </div>
                <div className="flex items-center justify-center mb-4">
                  <Brain className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-light text-center mb-3 text-black">
                  Get Your Adaptive Intelligence Plan
                </h3>
                <p className="text-sm font-light text-black text-center leading-relaxed">
                  AI combines modern science with 5,000 years of traditional wisdom — creating personalized protocols across fitness, nutrition, beauty, longevity.
                </p>
              </div>
            </motion.div>

            {/* Step 3 (Bottom) */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 2 * 0.1 }}
              viewport={{ once: true }}
              className="absolute bottom-[5%] left-1/2 transform -translate-x-1/2"
            >
              <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-all border-0 w-64">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4 mx-auto">
                  <span className="text-primary font-semibold text-lg">3</span>
                </div>
                <div className="flex items-center justify-center mb-4">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-light text-center mb-3 text-black">
                  Continuously Evolve & Optimize
                </h3>
                <p className="text-sm font-light text-black text-center leading-relaxed">
                  Your plan adapts in real-time based on progress, new data, and changing goals. Measurable improvements with predictive insights.
                </p>
              </div>
            </motion.div>

            {/* Step 4 (Left) */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 3 * 0.1 }}
              viewport={{ once: true }}
              className="absolute top-1/2 left-[5%] transform -translate-y-1/2"
            >
              <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-all border-0 w-64">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4 mx-auto">
                  <span className="text-primary font-semibold text-lg">4</span>
                </div>
                <div className="flex items-center justify-center mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-light text-center mb-3 text-black">
                  AI Recommends Your Next Optimization
                </h3>
                <p className="text-sm font-light text-black text-center leading-relaxed">
                  No more guessing. AI predicts optimal next tests, interventions & timing — maximizing results and continuous improvement.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}