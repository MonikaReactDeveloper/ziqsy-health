import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, TestTube, Eye, Leaf, Dna, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const methodologies = [
  {
    icon: TestTube,
    title: "Biomarker Analysis",
    description: "Comprehensive blood work and metabolic testing for precise health insights",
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
  "No manual tracking or reminder notifications",
  "Plans automatically update based on your schedule",
  "Clear probability scores for goal achievement", 
  "Seamless test scheduling and result integration",
  "Dynamic lifestyle adaptation without user input"
];

export default function MethodologySection() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-neutral">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4 font-serif-modern">
            Why Time is No Longer a Barrier
          </h2>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto font-inter">
            Health is deeply personal, but traditional approaches demand too much time. Ziqsy combines multiple scientific methodologies to create effortless, automatically-updating health plans that fit your life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Methodologies */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center font-serif-modern">
              <TestTube className="mr-3 h-6 w-6 text-primary" />
              Our Multi-Modal Approach
            </h3>
            <div className="space-y-6">
              {methodologies.map((method, index) => (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white shadow-sm hover:shadow-md transition-all border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-primary/10 p-3 rounded-lg">
                          <method.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-lg font-semibold text-slate-800 font-inter">
                              {method.title}
                            </h4>
                            <Badge variant="secondary" className="text-xs">
                              {method.badge}
                            </Badge>
                          </div>
                          <p className="text-slate-600 font-inter">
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
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center font-serif-modern">
              <Clock className="mr-3 h-6 w-6 text-secondary" />
              Effortless Health Management
            </h3>
            <Card className="bg-gradient-to-br from-secondary/5 to-primary/5 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="space-y-6">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-3"
                    >
                      <div className="bg-primary rounded-full w-2 h-2 mt-2 flex-shrink-0"></div>
                      <p className="text-slate-700 leading-relaxed font-inter">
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
                  className="mt-8 p-6 bg-white/60 rounded-xl"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <Calendar className="h-5 w-5 text-accent" />
                    <h4 className="font-semibold text-slate-800">Smart Scheduling</h4>
                  </div>
                  <p className="text-slate-600 text-sm font-inter">
                    Ziqsy automatically schedules your tests, tracks results, and updates your health plan without requiring any manual input or time from you.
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