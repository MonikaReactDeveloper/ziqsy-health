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
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Ziqsy handles test scheduling, tracks results, and updates your health plan with no effort or input needed from you",
    badge: "Automated"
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <Card className="bg-white shadow-lg border-0 overflow-hidden rounded-2xl">
            <CardContent className="p-8">
              <h3 className="text-black text-xl font-light mb-6 text-center">
                Our Comprehensive Approach
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* All methodologies combined */}
                <div className="space-y-4">
                  {methodologies.map((method, index) => (
                    <div key={method.title} className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <method.icon className="h-5 w-5 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-black text-sm font-medium leading-tight">
                            {method.title}
                          </h4>
                          <Badge variant="secondary" className="text-xs font-light bg-gray-100 text-gray-600 border-0 rounded-full px-2 py-0.5">
                            {method.badge}
                          </Badge>
                        </div>
                        <p className="text-gray-600 text-xs font-light leading-relaxed">
                          {method.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Benefits */}
                <div className="space-y-4">
                  <h4 className="text-black text-sm font-medium mb-3">What This Means for You:</h4>
                  {benefits.map((benefit, index) => (
                    <div key={benefit} className="flex items-start gap-3">
                      <div className="bg-primary/20 rounded-full p-1.5 flex-shrink-0 mt-1">
                        <div className="bg-primary w-1.5 h-1.5 rounded-full"></div>
                      </div>
                      <p className="text-black text-xs font-light leading-relaxed">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}