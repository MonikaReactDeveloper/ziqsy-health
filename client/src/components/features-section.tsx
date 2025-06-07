import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Brain, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react";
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
        
        {/* Desktop: 3 columns grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-4 lg:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Card className="bg-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-0 h-full p-4 lg:p-6 aspect-square">
                <CardContent className="p-0 h-full flex flex-col">
                  {/* Icon and title in one line */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-8 h-8 lg:w-10 lg:h-10 rounded-lg flex items-center justify-center ${feature.color} flex-shrink-0`}>
                      <feature.icon className="h-4 w-4 lg:h-5 lg:w-5" />
                    </div>
                    <h3 className="text-black text-sm lg:text-base font-semibold leading-tight">
                      {feature.title}
                    </h3>
                  </div>
                  {/* Description below */}
                  <p className="text-black text-xs lg:text-sm leading-relaxed flex-1">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Mobile: Horizontal scroll with arrows at bottom */}
        <div className="md:hidden">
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
                  className="flex-shrink-0"
                  style={{ width: '200px', height: '200px' }}
                >
                  <Card className="bg-white shadow-lg border-0 h-full p-4 aspect-square">
                    <CardContent className="p-0 h-full flex flex-col">
                      {/* Icon and title in one line */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${feature.color} flex-shrink-0`}>
                          <feature.icon className="h-3 w-3" />
                        </div>
                        <h3 className="text-black text-xs font-semibold leading-tight">
                          {feature.title}
                        </h3>
                      </div>
                      {/* Description below */}
                      <p className="text-black text-xs leading-relaxed flex-1">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Navigation arrows at bottom */}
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
