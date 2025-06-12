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
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-light mb-4 md:mb-6" style={{ color: '#000000' }}>
            What's Your Primary Health Intelligence Goal?
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          
          {/* Circular Health Goals Layout */}
          <div className="relative w-[600px] h-[600px] mx-auto mb-16">
            
            {/* Central Hub */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-10">
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-2xl">
                <div className="text-center text-white">
                  <div className="text-xl font-bold mb-1">Health</div>
                  <div className="text-sm">Intelligence</div>
                </div>
              </div>
            </div>

            {/* Pentagon Connection Lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 600">
              {/* Outer circle guide */}
              <circle
                cx="300"
                cy="300"
                r="220"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="1"
                strokeDasharray="12,8"
                className="opacity-20"
              />
              
              {/* Pentagon edges connecting vertices */}
              {goals.map((_, index) => {
                const currentAngle = (index * 72) - 90; // Current vertex
                const nextAngle = (((index + 1) % 5) * 72) - 90; // Next vertex
                
                const radius = 220;
                const centerX = 300;
                const centerY = 300;
                
                // Calculate exact pentagon vertex positions
                const x1 = centerX + radius * Math.cos((currentAngle * Math.PI) / 180);
                const y1 = centerY + radius * Math.sin((currentAngle * Math.PI) / 180);
                const x2 = centerX + radius * Math.cos((nextAngle * Math.PI) / 180);
                const y2 = centerY + radius * Math.sin((nextAngle * Math.PI) / 180);
                
                return (
                  <line
                    key={index}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="hsl(var(--primary))"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                    className="opacity-30"
                  />
                );
              })}
              
              {/* Lines from center to each vertex */}
              {goals.map((_, index) => {
                const angle = (index * 72) - 90;
                const radius = 220;
                const centerX = 300;
                const centerY = 300;
                
                const x = centerX + radius * Math.cos((angle * Math.PI) / 180);
                const y = centerY + radius * Math.sin((angle * Math.PI) / 180);
                
                return (
                  <line
                    key={`center-${index}`}
                    x1={centerX}
                    y1={centerY}
                    x2={x}
                    y2={y}
                    stroke="hsl(var(--primary))"
                    strokeWidth="1"
                    strokeDasharray="3,3"
                    className="opacity-15"
                  />
                );
              })}
            </svg>

            {/* Health Goals positioned at pentagon vertices */}
            {goals.map((goal, index) => {
              // Pentagon vertices: start from top and go clockwise
              const angle = (index * 72) - 90; // 72° apart for 5 items, -90° to start from top
              const radius = 220; // Distance from center to vertex
              const centerX = 300;
              const centerY = 300;
              
              // Calculate exact pentagon vertex positions
              const x = (centerX + radius * Math.cos((angle * Math.PI) / 180)) / 600 * 100;
              const y = (centerY + radius * Math.sin((angle * Math.PI) / 180)) / 600 * 100;
              
              const IconComponent = goal.icon;
              
              return (
                <motion.div
                  key={goal.id}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                  }}
                >
                  {/* Icon Circle */}
                  <div className="w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center relative hover:shadow-2xl transition-all duration-300 border-2 border-primary/10 hover:border-primary/30 group-hover:scale-110">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  
                  {/* Hover Card with Details */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 w-72 bg-white rounded-lg shadow-xl border p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 z-30 pointer-events-none">
                    <h4 className="font-bold text-gray-900 mb-3 text-lg">{goal.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {goal.description}
                    </p>
                    <div className="mt-4 w-full h-2 bg-primary/20 rounded-full">
                      <div className="h-full bg-primary rounded-full w-3/4"></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Click to explore this intelligence path</p>
                  </div>
                  
                  {/* Goal Label */}
                  <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-center max-w-[140px]">
                    <p className="text-sm font-semibold text-gray-800 leading-tight group-hover:text-primary transition-colors">
                      {goal.title}
                    </p>
                  </div>
                </motion.div>
              );
            })}

          </div>
          
          {/* Call-to-Action Below Circle */}
          <div className="text-center mt-12">
            <p className="text-lg text-gray-600 mb-6">
              Not sure which goal fits you best? Take our assessment to find your optimal health intelligence path.
            </p>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
            >
              Take Health Assessment
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}