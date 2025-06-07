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
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Card className="bg-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border-0 h-full flex flex-col p-6 md:p-8 lg:p-12" style={{ minHeight: '280px' }}>
                <CardContent className="p-0 flex flex-col h-full">
                  <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center ${feature.color} mb-4 md:mb-6`}>
                    <feature.icon className="h-6 w-6 md:h-8 md:w-8" />
                  </div>
                  <h3 className="text-black mb-4 md:mb-6 text-base md:text-lg font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-black text-sm md:text-base leading-relaxed flex-1">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
