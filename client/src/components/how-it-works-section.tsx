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
      className="full-width-bg section-spacing py-20" 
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
          {/* Desktop Layout - Exact replica of example image */}
          <div className="hidden md:block relative" style={{ minHeight: '600px' }}>

            {/* Content Grid - 2x2 layout for text content */}
            <div className="grid grid-cols-2 gap-x-24 gap-y-16 px-16 py-12">

              {/* Step 1 Content - Top Left */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-center pt-16"
              >
                <h3 className="text-lg font-medium mb-3 text-black">
                  {steps[0].title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {steps[0].description}
                </p>
              </motion.div>

              {/* Step 2 Content - Top Right */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-center pt-16"
              >
                <h3 className="text-lg font-medium mb-3 text-black">
                  {steps[1].title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {steps[1].description}
                </p>
              </motion.div>

              {/* Step 3 Content - Bottom Left */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-center pb-16"
              >
                <h3 className="text-lg font-medium mb-3 text-black">
                  {steps[2].title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {steps[2].description}
                </p>
              </motion.div>

              {/* Step 4 Content - Bottom Right */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-center pb-16"
              >
                <h3 className="text-lg font-medium mb-3 text-black">
                  {steps[3].title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {steps[3].description}
                </p>
              </motion.div>

            </div>

            {/* Connecting Lines - Rectangular Grid */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 2 }}>
              {/* Top horizontal line */}
              <line 
                x1="20%" y1="15%" 
                x2="80%" y2="15%" 
                stroke="#d1d5db" 
                strokeWidth="2" 
                strokeDasharray="6,6"
              />
              {/* Bottom horizontal line */}
              <line 
                x1="20%" y1="85%" 
                x2="80%" y2="85%" 
                stroke="#d1d5db" 
                strokeWidth="2" 
                strokeDasharray="6,6"
              />
              {/* Left vertical line */}
              <line 
                x1="20%" y1="15%" 
                x2="20%" y2="85%" 
                stroke="#d1d5db" 
                strokeWidth="2" 
                strokeDasharray="6,6"
              />
              {/* Right vertical line */}
              <line 
                x1="80%" y1="15%" 
                x2="80%" y2="85%" 
                stroke="#d1d5db" 
                strokeWidth="2" 
                strokeDasharray="6,6"
              />
            </svg>

            {/* Circles positioned at the corners of the grid */}

            {/* Step 1 Circle - Top Left Corner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="absolute z-10"
              style={{ 
                top: '10%', 
                left: '15%',
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div className="relative">
                <div 
                  className="w-17 h-17 rounded-full flex items-center justify-center shadow-lg relative"
                  style={{ 
                    backgroundColor: '#b8b8b8',
                    border: '3px solid #d1d5db',
                    width: '68px',
                    height: '68px'
                  }}
                >
                  <Upload className="w-7 h-7 text-white" />
                </div>
                {/* Step Number */}
                <div 
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md"
                  style={{ backgroundColor: '#b8b8b8', border: '2px solid #d1d5db' }}
                >
                  1
                </div>
              </div>
            </motion.div>

            {/* Step 2 Circle - Top Right Corner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="absolute z-10"
              style={{ 
                top: '10%', 
                right: '15%',
                transform: 'translate(50%, -50%)'
              }}
            >
              <div className="relative">
                <div 
                  className="w-17 h-17 rounded-full flex items-center justify-center shadow-lg relative"
                  style={{ 
                    backgroundColor: '#b8b8b8',
                    border: '3px solid #d1d5db',
                    width: '68px',
                    height: '68px'
                  }}
                >
                  <Brain className="w-7 h-7 text-white" />
                </div>
                <div 
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md"
                  style={{ backgroundColor: '#b8b8b8', border: '2px solid #d1d5db' }}
                >
                  2
                </div>
              </div>
            </motion.div>

            {/* Step 3 Circle - Bottom Left Corner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="absolute z-10"
              style={{ 
                bottom: '10%', 
                left: '15%',
                transform: 'translate(-50%, 50%)'
              }}
            >
              <div className="relative">
                <div 
                  className="w-17 h-17 rounded-full flex items-center justify-center shadow-lg relative"
                  style={{ 
                    backgroundColor: '#b8b8b8',
                    border: '3px solid #d1d5db',
                    width: '68px',
                    height: '68px'
                  }}
                >
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
                <div 
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md"
                  style={{ backgroundColor: '#b8b8b8', border: '2px solid #d1d5db' }}
                >
                  3
                </div>
              </div>
            </motion.div>

            {/* Step 4 Circle - Bottom Right Corner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute z-10"
              style={{ 
                bottom: '10%', 
                right: '15%',
                transform: 'translate(50%, 50%)'
              }}
            >
              <div className="relative">
                <div 
                  className="w-17 h-17 rounded-full flex items-center justify-center shadow-lg relative"
                  style={{ 
                    backgroundColor: '#b8b8b8',
                    border: '3px solid #d1d5db',
                    width: '68px',
                    height: '68px'
                  }}
                >
                  <Target className="w-7 h-7 text-white" />
                </div>
                <div 
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md"
                  style={{ backgroundColor: '#b8b8b8', border: '2px solid #d1d5db' }}
                >
                  4
                </div>
              </div>
            </motion.div>

          </div>

          {/* Mobile Layout - Vertical Stack */}
          <div className="md:hidden space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <div className="relative mb-6">
                  <div 
                    className="w-17 h-17 rounded-full flex items-center justify-center shadow-lg relative"
                    style={{ 
                      backgroundColor: '#b8b8b8',
                      border: '3px solid #d1d5db',
                      width: '68px',
                      height: '68px'
                    }}
                  >
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <div 
                    className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md"
                    style={{ backgroundColor: '#b8b8b8', border: '2px solid #d1d5db' }}
                  >
                    {step.id}
                  </div>
                </div>
                <div className="max-w-xs">
                  <h3 className="text-lg font-medium mb-3 text-black">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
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

