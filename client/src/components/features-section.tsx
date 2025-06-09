import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, Dna, Target, Zap, Microscope, Shield, AlertTriangle, Sparkles, Smartphone, ChevronLeft, ChevronRight, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import dnaImage from "@assets/dna-6517209_1280.jpg";
import trackerImage from "@assets/tracker-3735862_1280.jpg";
import bloodTestImage from "@assets/blood-test-5601437_1280.jpg";
import labImage from "@assets/lab-2815639_1280.jpg";
import doctorImage from "@assets/doctor-4303020_1280.jpg";
import mobileImage from "@assets/on-hand-mobile-4603315_1280.jpg";

const features = [
  {
    icon: Globe,
    title: "Ancient Wisdom Meets Modern AI",
    subtitle: "5,000 Years of Healing Knowledge + Cutting-Edge Science",
    description: "The only platform combining proven traditional medicine (Ayurveda, TCM) with advanced AI and genetic analysis for unprecedented personalization.",
    color: "text-primary bg-primary/10",
    bgImage: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    textColor: "text-white"
  },
  {
    icon: Dna,
    title: "Your Genetic Health Blueprint",
    subtitle: "DNA-Guided Personalization",
    description: "Health recommendations based on YOUR unique genetics and heritage, not population averages. Finally, protocols that work with your biology.",
    color: "text-secondary bg-secondary/10",
    bgImage: dnaImage,
    textColor: "text-white"
  },
  {
    icon: Sparkles,
    title: "Beauty & Appearance Intelligence",
    subtitle: "Data-Driven Beauty Optimization",
    description: "Leverage biomarkers, DNA & visual analysis to optimize skin, hair & appearance — with measurable, lasting results.",
    color: "text-accent bg-accent/10",
    bgImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    textColor: "text-white"
  },
  {
    icon: Target,
    title: "Cultural & Heritage Intelligence",
    subtitle: "Health Optimization for Your Background",
    description: "Different ethnicities have different health patterns. Ziqsy adapts interventions to your genetic heritage and cultural constitution.",
    color: "text-primary bg-primary/10",
    bgImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    textColor: "text-white"
  },
  {
    icon: Shield,
    title: "Risk Prevention Engine",
    subtitle: "Predict & Prevent Before Symptoms Appear",
    description: "AI monitors your body's data to predict health risks months or years early — enabling true prevention.",
    color: "text-secondary bg-secondary/10",
    bgImage: doctorImage,
    textColor: "text-white"
  },
  {
    icon: AlertTriangle,
    title: "Safety Cross-Check Intelligence",
    subtitle: "Optimized Interventions, Zero Dangerous Interactions",
    description: "Automatically screens supplements, medications & therapies for safety while maximizing beneficial synergies.",
    color: "text-accent bg-accent/10",
    bgImage: labImage,
    textColor: "text-white"
  },
  {
    icon: TrendingUp,
    title: "Continuous Health Evolution",
    subtitle: "Plans That Grow Smarter Over Time",
    description: "Unlike static protocols, your health strategy evolves with new data — ensuring continuous optimization and better results.",
    color: "text-primary bg-primary/10",
    bgImage: trackerImage,
    textColor: "text-white"
  },
  {
    icon: Zap,
    title: "Longevity Autopilot",
    subtitle: "Premium Health with Minimal Time Investment",
    description: "Automated research, testing & optimization saves 10+ hours weekly while delivering superior health outcomes.",
    color: "text-secondary bg-secondary/10",
    bgImage: mobileImage,
    textColor: "text-white"
  }
];

export default function FeaturesSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
          <h2 className="text-3xl md:text-4xl font-light" style={{ color: '#000000', marginBottom: 'var(--space-lg)' }}>
            Beyond Traditional Wellness
          </h2>
          <p className="text-lg font-light" style={{ color: '#000000', maxWidth: '48rem', margin: '0 auto' }}>
            Your life, your data, your biomarkers - Ziqsy does the rest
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
              {features.map((feature, index) => {
                const isHovered = hoveredIndex === index;
                const baseWidth = "w-[282px]";
                const expandedWidth = "w-[550px]";
                
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`flex-shrink-0 h-[381px] transition-all duration-300 ${isHovered ? expandedWidth : baseWidth}`}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <Card className="shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-0 h-full overflow-hidden relative">
                      <div 
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ 
                          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${feature.bgImage})`,
                          filter: 'blur(0.5px)',
                        }}
                      />
                      <div className="absolute inset-0 bg-black/30" />
                      <CardContent className="p-4 h-full flex flex-col relative z-10">
                        {/* Icon section - always at top */}
                        <div className="flex justify-center mb-4">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-white/20 backdrop-blur-sm`}>
                            <feature.icon className={`h-6 w-6 ${feature.textColor}`} />
                          </div>
                        </div>
                        
                        {/* Content section - positioned based on hover */}
                        {isHovered ? (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex-1 flex flex-col"
                          >
                            {/* Spacer to push content to bottom */}
                            <div className="flex-1"></div>
                            
                            {/* Content at bottom */}
                            <div className="text-center">
                              <h3 className={`${feature.textColor} text-lg font-light leading-tight mb-3 drop-shadow-md`}>
                                {feature.title}
                              </h3>
                              
                              <p className={`${feature.textColor} text-sm font-light italic mb-3 leading-tight drop-shadow-md`}>
                                {feature.subtitle}
                              </p>
                              
                              <div className="overflow-y-auto max-h-[120px] scrollbar-thin scrollbar-thumb-gray-300">
                                <p className={`${feature.textColor} text-sm font-light leading-relaxed drop-shadow-md`}>
                                  {feature.description}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        ) : (
                          <div className="mt-auto relative">
                            <div className="text-center pr-8">
                              <h3 className={`${feature.textColor} text-lg font-light leading-tight mb-2 drop-shadow-md`}>
                                {feature.title}
                              </h3>
                            </div>
                            <div className="absolute bottom-2 right-0 w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                              <ArrowRight className={`h-3 w-3 ${feature.textColor}`} />
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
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
