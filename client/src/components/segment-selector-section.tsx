import { motion } from "framer-motion";
import { Sparkles, Zap, Dna, Dumbbell, Moon, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const goals = [
  {
    id: 1,
    icon: Sparkles,
    title: "Beauty & Skin Intelligence",

    description: "Optimize skin, hair & appearance — beauty intelligence powered by your biomarkers & DNA."
  },
  {
    id: 2,
    icon: Zap,
    title: "Performance & Energy Optimization",

    description: "Athletic performance, cognitive function & daily energy."
  },
  {
    id: 3,
    icon: Moon,
    title: "Sleep & Recovery Intelligence",

    description: "Sleep optimization, stress management, recovery protocols."
  },
  {
    id: 4,
    icon: Dna,
    title: "Longevity & Aging Reversal",

    description: "Extend healthspan, prevent aging, optimize longevity markers."
  },
  {
    id: 5,
    icon: Dumbbell,
    title: "Body Composition & Fitness",

    description: "Muscle building, fat loss, metabolic optimization."
  },

];

export default function SegmentSelectorSection() {
  return (
    <section 
      id="segment-selector" 
      className="full-width-bg section-spacing" 
      style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)' }}
    >
      <div className="container">
        {/* Header Section - Two Equal Halves */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[300px]">
            {/* Left Half - Heading Only */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex items-center justify-center bg-white p-12"
            >
              <h2 className="text-4xl md:text-5xl font-light text-center" style={{ color: '#000000' }}>
                Why Ziqsy?
              </h2>
            </motion.div>

            {/* Right Half - Quote and Description */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center bg-gray-50 p-12"
            >
              <blockquote className="text-xl md:text-2xl font-light italic mb-8" style={{ color: '#000000' }}>
                "Stop settling for "okay" health when you could be unstoppable. Because your health journey should be as extraordinary as you are."
              </blockquote>
              <p className="text-lg font-light leading-relaxed" style={{ color: '#000000' }}>
                While others focus on symptoms, Ziqsy optimizes everything—your energy, skin, mind, and longevity. We unite modern science with ancient wisdom, factor in your DNA and heritage, and automate the complexity so you can focus on living your best life.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Health Goals Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-light mb-4" style={{ color: '#000000' }}>
              What's Your Primary Health Intelligence Goal?
            </h3>
          </div>
          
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
                    {/* Icon */}
                    <div className="flex items-center justify-center mb-4">
                      <goal.icon className="h-6 w-6 text-primary group-hover:text-primary/80 transition-colors" />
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