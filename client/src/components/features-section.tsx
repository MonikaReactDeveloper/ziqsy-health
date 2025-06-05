import { Card, CardContent } from "@/components/ui/card";
import { Heart, Brain, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Heart,
    title: "Vitality Tracking",
    description: "Real-time monitoring of your energy levels, sleep quality, and overall vitality metrics with AI-powered insights.",
    color: "text-primary bg-primary/10"
  },
  {
    icon: Brain,
    title: "Smart Recommendations",
    description: "Personalized health recommendations based on your unique biomarkers, lifestyle, and wellness goals.",
    color: "text-secondary bg-secondary/10"
  },
  {
    icon: TrendingUp,
    title: "Longevity Analytics",
    description: "Advanced analytics to track your aging process and optimize your path to healthy longevity.",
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
            Revolutionizing Health Management
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Intelligent technology meets personalized wellness to create your ultimate health companion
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
