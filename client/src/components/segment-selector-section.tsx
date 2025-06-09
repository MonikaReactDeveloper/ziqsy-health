import { motion } from "framer-motion";
import { Sparkles, Zap, Dna, Dumbbell, Moon, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const goals = [
  {
    id: 1,
    icon: Sparkles,
    title: "Beauty & Skin Intelligence",
    emoji: "✨",
    description: "Optimize skin, hair & appearance — beauty intelligence powered by your biomarkers & DNA."
  },
  {
    id: 2,
    icon: Zap,
    title: "Performance & Energy Optimization",
    emoji: "⚡",
    description: "Athletic performance, cognitive function & daily energy."
  },
  {
    id: 3,
    icon: Dna,
    title: "Longevity & Aging Reversal",
    emoji: "🧬",
    description: "Extend healthspan, prevent aging, optimize longevity markers."
  },
  {
    id: 4,
    icon: Dumbbell,
    title: "Body Composition & Fitness",
    emoji: "💪",
    description: "Muscle building, fat loss, metabolic optimization."
  },
  {
    id: 5,
    icon: Moon,
    title: "Sleep & Recovery Intelligence",
    emoji: "😴",
    description: "Sleep optimization, stress management, recovery protocols."
  },
  {
    id: 6,
    icon: Heart,
    title: "Health Companion for Complex Conditions",
    emoji: "🩺",
    description: "AI support for chronic conditions, medication optimization."
  }
];

export default function SegmentSelectorSection() {
  return (
    <section 
      id="segment-selector" 
      className="full-width-bg section-spacing" 
      style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)' }}
    >
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-light mb-6" style={{ color: '#000000' }}>
            What's Your Primary Health Intelligence Goal?
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.map((goal, index) => (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white hover:shadow-lg transition-all duration-300 border border-gray-200 h-full cursor-pointer group">
                  <CardContent className="p-6 text-center h-full flex flex-col">
                    {/* Icon and Emoji */}
                    <div className="flex items-center justify-center mb-4 space-x-2">
                      <goal.icon className="h-6 w-6 text-primary group-hover:text-primary/80 transition-colors" />
                      <span className="text-2xl">{goal.emoji}</span>
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-lg font-medium mb-3 text-black group-hover:text-primary transition-colors">
                      {goal.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-sm text-gray-600 leading-relaxed flex-grow">
                      {goal.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}