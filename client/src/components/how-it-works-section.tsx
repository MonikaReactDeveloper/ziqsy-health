import { motion } from "framer-motion";
import { Heart, Activity, Brain, Moon, Zap, Plus } from "lucide-react";

const healthCategories = [
  {
    id: 1,
    icon: Heart,
    title: "Heart health",
    position: { top: "5%", left: "50%", transform: "translateX(-50%)" }
  },
  {
    id: 2,
    icon: Brain,
    title: "Cognition", 
    position: { top: "20%", right: "12%" }
  },
  {
    id: 3,
    icon: Moon,
    title: "Sleep",
    position: { top: "50%", right: "5%" }
  },
  {
    id: 4,
    icon: Plus,
    title: "Recovery",
    position: { bottom: "20%", right: "12%" }
  },
  {
    id: 5,
    icon: Activity,
    title: "Endurance",
    position: { bottom: "20%", left: "12%" }
  },
  {
    id: 6,
    icon: Zap,
    title: "Hormone balance",
    position: { top: "50%", left: "5%" }
  },
  {
    id: 7,
    icon: Activity,
    title: "Inflammation",
    position: { top: "20%", left: "12%" }
  }
];

export default function HowItWorksSection() {
  return (
    <section 
      id="how-it-works" 
      className="full-width-bg section-spacing py-20" 
      style={{ background: '#e8f4f8' }}
    >
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="relative h-[600px] md:h-[700px]">
            
            {/* Central Content */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center max-w-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#2c5530' }}>
                  Test what matters
                </h2>
                <p className="text-lg mb-8 leading-relaxed" style={{ color: '#4a7c59' }}>
                  Meet your Healthspan Categories. With an Ultimate blood test, you'll get analysis for each one. Then you can follow up with targeted testing where you need it most.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  Shop Category Tests
                </motion.button>
              </motion.div>
            </div>

            {/* Health Category Items Positioned in Circle */}
            {healthCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="absolute"
                style={category.position}
              >
                <div className="flex flex-col items-center text-center">
                  {/* Icon Circle */}
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full shadow-lg flex items-center justify-center mb-3 relative">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-green-100 rounded-full flex items-center justify-center">
                      <category.icon className="w-6 h-6 md:w-8 md:h-8 text-green-600" />
                    </div>

                  </div>
                  {/* Title */}
                  <span className="text-sm md:text-base font-semibold max-w-20 leading-tight" style={{ color: '#2c5530' }}>
                    {category.title}
                  </span>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}