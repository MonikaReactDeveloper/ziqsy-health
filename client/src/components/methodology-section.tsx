import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, TestTube, Eye, Leaf, Dna, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import bloodTestImage from "@assets/blood-test-5601437_1280.jpg";
import eyeImage from "@assets/eye-2681783_1280.jpg";
import microscopeImage from "@assets/microscope-385364_1280.jpg";
import dnaImage from "@assets/dna-6517209_1280.jpg";
import tasksImage from "@assets/tasks-4026398_1280.jpg";

const methodologies = [
  {
    icon: TestTube,
    title: "Biomarker Analysis",
    description: "Advanced blood and metabolic testing for sharper, smarter health insights",
    badge: "Free & Paid Tests",
    bgImage: bloodTestImage
  },
  {
    icon: Eye,
    title: "Visual Analysis",
    description: "Advanced imaging and visual assessment for health pattern recognition",
    badge: "AI-Powered",
    bgImage: eyeImage
  },
  {
    icon: Leaf,
    title: "Traditional Medicine",
    description: "Ayurveda and TCM principles integrated with modern science",
    badge: "Holistic",
    bgImage: microscopeImage
  },
  {
    icon: Dna,
    title: "Genetic Profiling",
    description: "DNA analysis and pharmacogenomics for personalized treatment paths",
    badge: "Precision Medicine",
    bgImage: dnaImage
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Ziqsy handles test scheduling, tracks results, and updates your health plan with no effort or input needed from you",
    badge: "Automated",
    bgImage: tasksImage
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
    <section id="methodology" className="full-width-bg section-spacing relative" style={{ background: 'linear-gradient(135deg, #3a3835 0%, #2c2a27 100%)' }}>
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
          <h2 className="text-3xl md:text-4xl font-light" style={{ color: '#ffffff', marginBottom: 'var(--space-lg)' }}>
            Why Ziqsy?
          </h2>
          <p className="text-lg font-light" style={{ color: '#ffffff', maxWidth: '64rem', margin: '0 auto' }}>
            Stop settling for "okay" health when you could be unstoppable.
          </p>
          <p className="text-lg font-light" style={{ color: '#ffffff', maxWidth: '64rem', margin: 'var(--space-md) auto 0 auto' }}>
            While others focus on symptoms, Ziqsy optimizes everything—your energy, skin, mind, and longevity. We unite modern science with ancient wisdom, factor in your DNA and heritage, and automate the complexity so you can focus on living your best life.
          </p>
          <p className="text-lg font-light italic" style={{ color: '#ffffff', maxWidth: '64rem', margin: 'var(--space-md) auto 0 auto' }}>
            Because your health journey should be as extraordinary as you are.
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
            <h3 className="text-white mb-6 md:mb-8 lg:mb-12 flex items-center text-xl font-light">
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
                  <Card className="bg-white shadow-sm hover:shadow-md transition-all border-0 overflow-hidden relative">
                    <div 
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ 
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.8)), url(${method.bgImage})`,
                      }}
                    />
                    <CardContent className="p-0 relative z-10">
                      <div className="flex items-stretch">
                        <div className="bg-primary/10 p-4 md:p-6 flex items-center justify-center min-w-[60px] md:min-w-[80px]">
                          <method.icon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                        </div>
                        <div className="flex-1 p-4 md:p-6">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                            <h4 className="text-black text-lg font-light leading-tight">
                              {method.title}
                            </h4>
                            <span className="text-sm font-light text-primary/80 uppercase tracking-wide self-start">
                              {method.badge}
                            </span>
                          </div>
                          <p className="text-black/70 text-sm font-light leading-relaxed">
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
                

              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}