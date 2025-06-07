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
    <section id="features" className="section section-wellness full-width">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center content-block"
        >
          <h2 style={{ 
            fontFamily: 'var(--font-primary)',
            fontWeight: 'var(--weight-thin)',
            fontSize: 'clamp(32px, 6vw, 48px)',
            lineHeight: '1.2',
            letterSpacing: '-0.01em',
            color: '#000000',
            textAlign: 'center',
            marginBottom: 'var(--space-lg)'
          }}>
            Personalized Wellness Intelligence
          </h2>
          <p style={{ 
            fontFamily: 'var(--font-primary)',
            fontWeight: 'var(--weight-thin)',
            fontSize: 'clamp(16px, 2.5vw, 18px)',
            lineHeight: '1.8',
            letterSpacing: '0.01em',
            color: '#000000',
            maxWidth: '600px', 
            margin: '0 auto'
          }}>
            Adaptive health plans that learn from your unique biomarkers, lifestyle patterns, and wellness goals.
          </p>
        </motion.div>
        
        <div className="grid-3" style={{ marginTop: 'var(--space-3xl)' }}>
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white border-0" style={{ 
                minHeight: '300px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}>
                <CardContent style={{ 
                  padding: 'var(--space-2xl)', 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  textAlign: 'center'
                }}>
                  <div style={{ 
                    padding: 'var(--space-lg)', 
                    borderRadius: '50%', 
                    backgroundColor: '#f8fafb', 
                    marginBottom: 'var(--space-xl)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    alignSelf: 'center',
                    width: '80px',
                    height: '80px'
                  }}>
                    <feature.icon style={{ height: '32px', width: '32px', color: '#000000' }} />
                  </div>
                  <div style={{ flex: '1', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h3 style={{ 
                      fontFamily: 'var(--font-primary)',
                      fontWeight: 'var(--weight-thin)',
                      fontSize: 'clamp(20px, 3vw, 24px)',
                      lineHeight: '1.3',
                      color: '#000000',
                      marginBottom: 'var(--space-lg)'
                    }}>
                      {feature.title}
                    </h3>
                    <p style={{ 
                      fontFamily: 'var(--font-primary)',
                      fontWeight: 'var(--weight-thin)',
                      fontSize: 'clamp(14px, 2vw, 16px)',
                      lineHeight: '1.8',
                      letterSpacing: '0.01em',
                      color: '#000000'
                    }}>
                      {feature.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
