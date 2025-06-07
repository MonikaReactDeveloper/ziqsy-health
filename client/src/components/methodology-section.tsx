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
    <section className="full-width-bg section-spacing" style={{ background: 'linear-gradient(135deg, #3a3835 0%, #2c2a27 100%)' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
          style={{ marginBottom: 'var(--space-3xl)' }}
        >
          <h2 style={{ color: '#ffffff', marginBottom: 'var(--space-lg)' }}>
            Why Time is No Longer a Barrier
          </h2>
          <p style={{ color: '#ffffff', maxWidth: '64rem', margin: '0 auto' }}>
            Health is personal, but traditional methods take too long. Ziqsy uses smart science and automation to deliver effortless, evolving health plans that fit your life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 'var(--space-xl)', marginBottom: 'var(--space-3xl)' }}>
          {/* Methodologies */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 style={{ color: '#ffffff', marginBottom: 'var(--space-3xl)', display: 'flex', alignItems: 'center' }}>
              <TestTube className="mr-3 h-6 w-6 text-primary" />
              Our Multi-Modal Approach
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              {methodologies.map((method, index) => (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white shadow-sm hover:shadow-md transition-all border-l-4 border-l-primary">
                    <CardContent style={{ padding: 'var(--space-lg)' }}>
                      <div className="flex items-start" style={{ gap: 'var(--space-lg)' }}>
                        <div className="bg-primary/10 p-3 rounded-lg">
                          <method.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-sm)' }}>
                            <h4 style={{ color: '#000000' }}>
                              {method.title}
                            </h4>
                            <Badge variant="secondary" className="text-xs">
                              {method.badge}
                            </Badge>
                          </div>
                          <p style={{ color: '#000000' }}>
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
            <h3 style={{ color: '#ffffff', marginBottom: 'var(--space-3xl)', display: 'flex', alignItems: 'center' }}>
              <Clock className="mr-3 h-6 w-6 text-secondary" />
              Effortless Health Management
            </h3>
            <Card className="bg-white border-0 shadow-lg">
              <CardContent style={{ padding: 'var(--space-3xl)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start"
                      style={{ gap: 'var(--space-md)' }}
                    >
                      <div className="bg-primary rounded-full w-2 h-2 mt-2 flex-shrink-0"></div>
                      <p style={{ color: '#000000', lineHeight: '1.8' }}>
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
                  className="bg-gray-50 rounded-xl"
                  style={{ marginTop: 'var(--space-3xl)', padding: 'var(--space-lg)' }}
                >
                  <div className="flex items-center" style={{ gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
                    <Calendar className="h-5 w-5 text-accent" />
                    <h4 style={{ color: '#000000' }}>Smart Scheduling</h4>
                  </div>
                  <p style={{ color: '#000000', fontSize: '14px' }}>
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