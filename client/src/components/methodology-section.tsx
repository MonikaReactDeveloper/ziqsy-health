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
    <section className="full-width-bg section-spacing bg-slate-900">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center content-spacing"
        >
          <h2 className="text-pure-white content-spacing">
            Why Time is No Longer a Barrier
          </h2>
          <p className="text-pure-white max-w-4xl mx-auto">
            Health is personal, but traditional methods take too long. Ziqsy uses smart science and automation to deliver effortless, evolving health plans that fit your life.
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
            <h3 className="text-pure-white mb-8 flex items-center">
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
                            <h4 className="text-pure-black">
                              {method.title}
                            </h4>
                            <Badge variant="secondary" className="text-xs">
                              {method.badge}
                            </Badge>
                          </div>
                          <p className="text-pure-black">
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
            <h3 className="text-pure-white mb-8 flex items-center">
              <Clock className="mr-3 h-6 w-6 text-secondary" />
              Effortless Health Management
            </h3>
            <Card className="bg-white border-0 shadow-lg">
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
                      <p className="text-pure-black leading-relaxed">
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
                  className="mt-8 p-6 bg-gray-50 rounded-xl"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <Calendar className="h-5 w-5 text-accent" />
                    <h4 className="text-pure-black">Smart Scheduling</h4>
                  </div>
                  <p className="text-pure-black text-sm">
                    Ziqsy handles test scheduling, tracks results, and updates your health plan with no effort or input needed from you.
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