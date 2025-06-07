import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Brain, TrendingUp, Eye, Target, Activity, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";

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
  },
  {
    icon: Brain,
    title: "Intelligent Adaptation",
    description: "Ziqsy personalizes your health strategy based on your unique biology and daily patterns.",
    color: "text-primary bg-primary/10"
  },
  {
    icon: Eye,
    title: "Visual Biomarker Tracking",
    description: "AI analyzes facial features and visual biomarkers to identify subtle health changes early.",
    color: "text-secondary bg-secondary/10"
  },
  {
    icon: Target,
    title: "Personalized Response Prediction",
    description: "Advanced algorithms predict how your body will respond to specific treatments with precision.",
    color: "text-accent bg-accent/10"
  },
  {
    icon: Activity,
    title: "Pattern Detection & Deviation Analysis",
    description: "Continuous tracking detects deviations from your optimal baseline for early intervention.",
    color: "text-primary bg-primary/10"
  },
  {
    icon: Shield,
    title: "Proactive Intervention",
    description: "While traditional healthcare waits for disease to manifest, Ziqsy takes continuous preventive action, intercepting potential health issues before they develop.",
    subtitle: "Prevention before symptoms appear",
    color: "text-secondary bg-secondary/10"
  }
];

export default function FeaturesSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollPosition = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScrollPosition);
      // Initial check with timeout to ensure DOM is ready
      setTimeout(checkScrollPosition, 100);
      return () => container.removeEventListener('scroll', checkScrollPosition);
    }
  }, []);

  // Also check on window resize
  useEffect(() => {
    const handleResize = () => checkScrollPosition();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <section id="features" className="full-width-bg section-spacing" style={{ background: 'linear-gradient(135deg, #f5f4f2 0%, #ebe8e4 100%)' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
          style={{ marginBottom: 'var(--space-3xl)' }}
        >
          <h2 style={{ color: '#000000', marginBottom: 'var(--space-lg)' }}>
            Care that adapts to you
          </h2>
          <p style={{ color: '#000000', maxWidth: '48rem', margin: '0 auto' }}>
            No tracking, No hassle! Your life, your data, your biomarkers - Ziqsy does the rest
          </p>
        </motion.div>
        
        {/* Universal layout: Horizontal scroll with arrows at bottom for all screen sizes */}
        <div>
          {/* Scrollable container */}
          <div 
            ref={scrollContainerRef}
            className="overflow-x-auto scrollbar-hide mb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex gap-4 pb-4" style={{ width: 'max-content' }}>
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex-shrink-0 w-[140px] h-[140px] sm:w-[160px] sm:h-[160px] md:w-[170px] md:h-[170px] lg:w-[180px] lg:h-[180px]"
                >
                  <Card className="bg-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-0 h-full aspect-square">
                    <CardContent className="p-3 sm:p-3.5 md:p-4 lg:p-4.5 h-full flex flex-col justify-between">
                      {/* Icon and title in one line */}
                      <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 lg:gap-3">
                        <div className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 rounded-lg flex items-center justify-center ${feature.color} flex-shrink-0`}>
                          <feature.icon className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4 lg:h-4.5 lg:w-4.5" />
                        </div>
                        <h3 className="text-black text-xs sm:text-sm md:text-sm lg:text-base font-semibold leading-tight">
                          {feature.title}
                        </h3>
                      </div>
                      
                      <div className="mb-2 sm:mb-2.5 md:mb-3 lg:mb-3">
                        {feature.subtitle && (
                          <p className="text-primary text-[10px] sm:text-xs md:text-xs lg:text-sm font-medium mb-2 sm:mb-2.5 md:mb-3 lg:mb-3 leading-tight">
                            {feature.subtitle}
                          </p>
                        )}
                        
                        <p className="text-black/70 text-[10px] sm:text-xs md:text-xs lg:text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Navigation arrows at bottom for all screen sizes */}
          <div className="flex justify-center gap-4 mt-2">
            <Button
              onClick={scrollLeft}
              variant="outline"
              size="icon"
              className={`bg-white border-gray-300 shadow-lg hover:bg-gray-50 transition-all ${
                !canScrollLeft ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl'
              }`}
              disabled={!canScrollLeft}
            >
              <ChevronLeft className="h-5 w-5 text-gray-700" />
            </Button>

            <Button
              onClick={scrollRight}
              variant="outline"
              size="icon"
              className={`bg-white border-gray-300 shadow-lg hover:bg-gray-50 transition-all ${
                !canScrollRight ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl'
              }`}
              disabled={!canScrollRight}
            >
              <ChevronRight className="h-5 w-5 text-gray-700" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
