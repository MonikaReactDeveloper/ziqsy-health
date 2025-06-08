import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, Dna, Target, Zap, Microscope, Shield, AlertTriangle, Sparkles, Smartphone, ChevronLeft, ChevronRight } from "lucide-react";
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
    title: "Multimodal Health Engine",
    subtitle: "East Meets West, Personalized to YOU",
    description: "WORLD'S FIRST: The only longevity system combining cutting-edge science with 5,000-year-old Ayurveda and Traditional Chinese Medicine. Tailored to your body type, DNA, and ethnic background—because generic health advice is dead.",
    color: "text-primary bg-primary/10",
    bgImage: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    textColor: "text-white"
  },
  {
    icon: Dna,
    title: "DNA + Pharmacogenomics Health AI",
    subtitle: "Your Genes Command Your Results",
    description: "BREAKTHROUGH: Your genetics control how you metabolize everything. Ziqsy automatically factors YOUR DNA and pharmacogenomics into every single recommendation. No more supplement roulette—just what works for YOUR biology.",
    color: "text-secondary bg-secondary/10",
    bgImage: dnaImage,
    textColor: "text-white"
  },
  {
    icon: Target,
    title: "Body Type + Ethnic Intelligence Engine",
    subtitle: "Finally, Health That Fits Your Heritage",
    description: "REVOLUTIONARY: Different bodies, different rules. The first platform adapting interventions to your body type, ethnic background, and gender-specific risks. Stop forcing your Korean metabolism to follow Mediterranean diets.",
    color: "text-accent bg-accent/10",
    bgImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    textColor: "text-white"
  },
  {
    icon: Zap,
    title: "Longevity Autopilot",
    subtitle: "Time-Saving Health for Busy Legends",
    description: "GAME-CHANGER: Time kills more health goals than genetics. Ziqsy automates the research, testing, planning, and tracking—saving you 10+ hours weekly while keeping you younger, stronger, sharper.",
    color: "text-primary bg-primary/10",
    bgImage: doctorImage,
    textColor: "text-white"
  },
  {
    icon: Microscope,
    title: "Testing-Included Health Platform",
    subtitle: "Proof Your Body Can't Argue With",
    description: "INDUSTRY FIRST: Stop guessing, start proving. Essential biomarker testing included in your subscription—discover which supplements, nutrition, and therapies actually move the needle for YOUR unique biology.",
    color: "text-secondary bg-secondary/10",
    bgImage: bloodTestImage,
    textColor: "text-white"
  },
  {
    icon: Shield,
    title: "Smart Health Safety Net",
    subtitle: "Doctor-Level Safety, Consumer-Level Ease",
    description: "NEVER BEFORE: Every recommendation cross-checked against your medications, conditions, and existing protocols. Drug interactions flagged, doctor consultations triggered when needed—like having a medical team in your pocket.",
    color: "text-accent bg-accent/10",
    bgImage: labImage,
    textColor: "text-white"
  },
  {
    icon: AlertTriangle,
    title: "Proactive Health Alert System",
    subtitle: "Catch Problems Before They Catch You",
    description: "BREAKTHROUGH TECH: Your personal early warning system. Ziqsy flags health risks and triggers interventions months before you'd visit a doctor. Prevention isn't just better—it's everything.",
    color: "text-primary bg-primary/10",
    bgImage: mobileImage,
    textColor: "text-white"
  },
  {
    icon: Sparkles,
    title: "Complete Human Optimization",
    subtitle: "Look Incredible, Feel Unstoppable",
    description: "TOTAL TRANSFORMATION: Beyond basic weight loss. Optimize skin radiance, body composition, mental clarity, energy levels, and stress resilience. Become the best version of yourself—inside, outside, everywhere.",
    color: "text-secondary bg-secondary/10",
    bgImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    textColor: "text-white"
  },
  {
    icon: Smartphone,
    title: "Intelligent Wearable Integration",
    subtitle: "Your Data, Actually Working for You",
    description: "NEXT-LEVEL: Connect Oura, Garmin, Apple Watch, and more. Ziqsy transforms your device data into personalized interventions that deliver results—not just pretty dashboards that collect dust.",
    color: "text-accent bg-accent/10",
    bgImage: trackerImage,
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
          <h2 className="text-3xl md:text-4xl" style={{ color: '#000000', marginBottom: 'var(--space-lg)', fontWeight: '600' }}>
            Beyond Traditional Wellness
          </h2>
          <p className="text-lg" style={{ color: '#000000', maxWidth: '48rem', margin: '0 auto', fontWeight: '400' }}>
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
