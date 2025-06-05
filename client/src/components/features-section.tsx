import { Card, CardContent } from "@/components/ui/card";
import { Heart, Brain, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Heart,
    title: "Auto-Updating Plans",
    description: "Dynamic health plans that seamlessly adapt to your calendar, biomarkers, and lifestyle changes without manual tracking.",
    color: "text-primary bg-primary/10"
  },
  {
    icon: Brain,
    title: "Multi-Modal Analysis",
    description: "Combines biomarkers, visual analysis, Ayurveda, TCM, genetics, and pharmacogenomics for personalized insights.",
    color: "text-secondary bg-secondary/10"
  },
  {
    icon: TrendingUp,
    title: "Success Probability",
    description: "Clear probability metrics for achieving your health goals with scheduled tests and evidence-based recommendations.",
    color: "text-accent bg-accent/10"
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Health That Fits Your Life
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            No more time-consuming health tracking. Ziqsy automatically creates and updates your personalized health plan based on your unique profile and schedule.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-br from-neutral to-white p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border-0">
                <CardContent className="p-0">
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${feature.color}`}>
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600">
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
