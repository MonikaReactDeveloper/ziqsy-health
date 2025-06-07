import { Card, CardContent } from "@/components/ui/card";
import { Heart, Brain, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Heart,
    title: "Auto-Updating Plans",
    description: "We reads your schedule, follows your body, and updates your plan - so you can just live.",
    color: "text-primary bg-primary/10"
  },
  {
    icon: Brain,
    title: "Multi-Modal Analysis",
    description: "We combine biomarkers, DNA, Ayurveda, and TCM for insights as unique as you.",
    color: "text-secondary bg-secondary/10"
  },
  {
    icon: TrendingUp,
    title: "Success Probability",
    description: "Clear metrics, smart tests, and real results, making your health goals within reach.",
    color: "text-accent bg-accent/10"
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="section" style={{ backgroundColor: '#fafafa' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
          style={{ marginBottom: 'var(--space-4xl)' }}
        >
          <h2 style={{ marginBottom: 'var(--space-lg)' }}>
            Advanced health analysis
          </h2>
          <p style={{ 
            fontSize: '18px',
            lineHeight: '1.6',
            color: '#737373',
            maxWidth: '580px', 
            margin: '0 auto'
          }}>
            Multi-modal approach combining biomarkers, genetics, and traditional medicine for precise health optimization.
          </p>
        </motion.div>
        
        <div className="grid-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="card">
                <div style={{ 
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center'
                }}>
                  <div style={{ 
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    backgroundColor: '#f5f5f5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 'var(--space-lg)'
                  }}>
                    <feature.icon style={{ 
                      width: '24px', 
                      height: '24px', 
                      color: '#1a1a1a' 
                    }} />
                  </div>
                  <h3 style={{ 
                    marginBottom: 'var(--space-md)',
                    color: '#1a1a1a'
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{ 
                    color: '#737373',
                    lineHeight: '1.6'
                  }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
