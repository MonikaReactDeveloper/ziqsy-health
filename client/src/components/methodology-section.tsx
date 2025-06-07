import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, TestTube, Eye, Leaf, Dna, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const methodologies = [
  {
    icon: TestTube,
    title: "Biomarker Analysis",
    description: "Advanced blood and metabolic testing for sharper, smarter health insights",
    badge: "Free & Paid Tests"
  },
  {
    icon: Eye,
    title: "Visual Analysis",
    description: "Advanced imaging and visual assessment for health pattern recognition",
    badge: "AI-Powered"
  },
  {
    icon: Leaf,
    title: "Traditional Medicine",
    description: "Ayurveda and TCM principles integrated with modern science",
    badge: "Holistic"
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
  return (
    <section className="full-width-bg section-spacing relative" style={{ background: 'linear-gradient(135deg, #3a3835 0%, #2c2a27 100%)' }}>
      {/* Top gradient fade to blend with features section */}
      <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none z-10"
           style={{
             background: 'linear-gradient(to bottom, rgba(245,244,242,0.95) 0%, rgba(245,244,242,0.7) 25%, rgba(245,244,242,0.3) 50%, rgba(245,244,242,0.1) 75%, transparent 100%)'
           }}></div>
      
      {/* Bottom gradient fade to blend with videos section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10"
           style={{
             background: 'linear-gradient(to top, rgba(237,232,224,0.95) 0%, rgba(237,232,224,0.7) 25%, rgba(237,232,224,0.3) 50%, rgba(237,232,224,0.1) 75%, transparent 100%)'
           }}></div>
      
      <div className="container relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
          style={{ marginBottom: 'var(--space-3xl)' }}
        >
          <h2 style={{ color: '#ffffff', marginBottom: 'var(--space-lg)' }}>
            Why Ziqsy?
          </h2>
          <p style={{ color: '#ffffff', maxWidth: '64rem', margin: '0 auto' }}>
            Health is personal, but traditional methods take too long. Ziqsy uses smart science and automation to deliver effortless, evolving health plans that fit your life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 mb-8 md:mb-12 lg:mb-16">
          {/* Methodologies */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-1"
          >
            <h3 className="text-white mb-6 md:mb-8 lg:mb-12 flex items-center text-lg md:text-xl">
              <TestTube className="mr-3 h-5 w-5 md:h-6 md:w-6 text-primary flex-shrink-0" />
              <span className="leading-tight">Our Multi-Modal Approach</span>
            </h3>
            <div className="flex flex-col gap-4 md:gap-6">
              {methodologies.map((method, index) => (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white shadow-sm hover:shadow-md transition-all border-0 overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex items-stretch">
                        <div className="bg-primary/5 p-4 md:p-6 flex items-center justify-center min-w-[60px] md:min-w-[80px]">
                          <method.icon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                        </div>
                        <div className="flex-1 p-4 md:p-6">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                            <h4 className="text-black text-sm md:text-base font-semibold leading-tight">
                              {method.title}
                            </h4>
                            <span className="text-xs font-medium text-primary/80 uppercase tracking-wide self-start">
                              {method.badge}
                            </span>
                          </div>
                          <p className="text-black/70 text-xs md:text-sm leading-relaxed">
                            {method.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-2 lg:order-2"
          >
            <h3 className="text-white mb-6 md:mb-8 lg:mb-12 flex items-center text-lg md:text-xl">
              <Clock className="mr-3 h-5 w-5 md:h-6 md:w-6 text-secondary flex-shrink-0" />
              <span className="leading-tight">Effortless Health Management</span>
            </h3>
            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-4 md:p-6 lg:p-8">
                <div className="flex flex-col gap-4 md:gap-6">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3 md:gap-4"
                    >
                      <div className="bg-primary rounded-full w-2 h-2 mt-2 flex-shrink-0"></div>
                      <p className="text-black leading-relaxed text-sm md:text-base">
                        {benefit}
                      </p>
                    </motion.div>
                  ))}
                </div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-xl mt-6 md:mt-8 lg:mt-12 p-4 md:p-6"
                >
                  <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                    <TestTube className="h-4 w-4 md:h-5 md:w-5 text-accent flex-shrink-0" />
                    <h4 className="text-black font-medium text-sm md:text-base">Our Multi-Modal Approach</h4>
                  </div>
                  <p className="text-black text-xs md:text-sm leading-relaxed">
                    Combining biomarker analysis, visual assessment, traditional medicine, and genetic profiling for comprehensive health optimization tailored to your unique biology.
                  </p>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}