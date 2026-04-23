import { Sparkles, Zap, Dna, Dumbbell, Moon, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
   {
 
    title: "Ancient Wisdom Meets Modern AI",
    subtitle: "5,000 Years of Healing Knowledge + Cutting-Edge Science",
    description: "The only platform combining proven traditional medicine (Ayurveda, TCM) with advanced AI and genetic analysis for unprecedented personalization.",
    color: "text-primary bg-primary/10",
    image: "/modernai.jpeg",
  
  },
  {

    title: "Your Genetic Health Blueprint",
    subtitle: "DNA-Guided Personalization",
    description: "Health recommendations based on YOUR unique genetics and heritage, not population averages. Finally, protocols that work with your biology.",

    image: "/dna.png"
  },
  {
    
    title: "Beauty & Appearance Intelligence",
    subtitle: "Data-Driven Beauty Optimization",
    description: "Leverage biomarkers, DNA & visual analysis to optimize skin, hair & appearance — with measurable, lasting results.",
  
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  
  },
  {
    
    title: "Cultural & Heritage Intelligence",
    subtitle: "Health Optimization for Your Background",
    description: "Different ethnicities have different health patterns. Ziqsy adapts interventions to your genetic heritage and cultural constitution.",
    
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    
  },
  {
    
    title: "Risk Prevention Engine",
    subtitle: "Predict & Prevent Before Symptoms Appear",
    description: "AI monitors your body's data to predict health risks months or years early — enabling true prevention.",
    
    image: "/ai.jpg",
  
  },
  {
      title: "Safety Cross-Check Intelligence",
    subtitle: "Optimized Interventions, Zero Dangerous Interactions",
    description: "Automatically screens supplements, medications & therapies for safety while maximizing beneficial synergies.",
    
  image: "/safety.jpg",

  },
  {
    
    title: "Continuous Health Evolution",
    subtitle: "Plans That Grow Smarter Over Time",
    description: "Unlike static protocols, your health strategy evolves with new data — ensuring continuous optimization and better results.",
    
    image: "/health-evalution.jpg",
  
  },
  {
    
    title: "Longevity Autopilot",
    subtitle: "Premium Health with Minimal Time Investment",
    description: "Automated research, testing & optimization saves 10+ hours weekly while delivering superior health outcomes.",
    
    image: "/why-ziqsy.jpg",
    
  }
];

export default function SegmentSelectorSection() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const next = () =>
    setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  const slide = slides[index];

  return (
    <section className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-light text-black mb-3">
            Beyond traditional wellness
          </h2>
          <p className="text-sm text-gray-500">
            Your life, your data, your biomarkers — Ziqsy does the rest
          </p>
        </div>

        {/* Content */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          {/* Image */}
          <div className="w-full max-w-md mx-auto">
            <AnimatePresence mode="wait">
              <motion.img
                key={slide.image}
                src={slide.image}
                alt={slide.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-[400px] object-cover"
              />
            </AnimatePresence>
          </div>

          {/* Text */}
          <div className="max-w-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {slide.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {slide.subtitle}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {slide.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Arrows */}
          <div className="absolute right-0 -bottom-14 flex gap-2">
            <button
              onClick={prev}
              className="w-9 h-9 flex items-center justify-center border border-gray-300 text-gray-600 hover:bg-gray-900 hover:text-white transition"
            >
              ←
            </button>
            <button
              onClick={next}
              className="w-9 h-9 flex items-center justify-center border border-gray-300 text-gray-600 hover:bg-gray-900 hover:text-white transition"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}