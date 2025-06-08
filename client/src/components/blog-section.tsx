import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useRef, useState, useEffect } from "react";

const blogPosts = [
  {
    id: 1,
    title: "Why Your Health Plan Should Adapt to Your Schedule",
    excerpt: "Traditional health tracking fails because it doesn't fit real life. Learn how dynamic, calendar-integrated plans deliver better results.",
    category: "Personalization",
    categoryColor: "bg-primary/10 text-primary",
    date: "Dec 15, 2024",
    image: "/diary-image.jpg"
  },
  {
    id: 2,
    title: "The Future of Biomarker-Based Medicine",
    excerpt: "How combining traditional wisdom from Ayurveda and TCM with modern genetics creates precision health plans tailored to you.",
    category: "Science",
    categoryColor: "bg-secondary/10 text-secondary",
    date: "Dec 12, 2024",
    image: "/microscope-image.jpg"
  },
  {
    id: 3,
    title: "Beyond Wearables: Visual Health Analysis",
    excerpt: "Advanced imaging and AI-powered visual analysis reveal health patterns that traditional tracking methods miss entirely.",
    category: "Technology",
    categoryColor: "bg-accent/10 text-accent",
    date: "Dec 10, 2024",
    image: "/eye-image.jpg"
  },
  {
    id: 4,
    title: "The Personalized Medicine Revolution",
    excerpt: "One-size-fits-all health advice is dead. Learn how DNA analysis, pharmacogenomics, and biomarker testing create truly personalized health strategies that work for your unique biology.",
    category: "Science",
    categoryColor: "bg-secondary/10 text-secondary",
    date: "Dec 8, 2024",
    image: "/stethoscope-image.jpg"
  },
  {
    id: 5,
    title: "Ancient Wisdom Meets Modern Science",
    excerpt: "Ayurveda and Traditional Chinese Medicine have guided health for millennia. Discover how integrating these time-tested approaches with modern research creates powerful healing protocols.",
    category: "Traditional Medicine",
    categoryColor: "bg-primary/10 text-primary",
    date: "Dec 5, 2024",
    image: "/ayurveda-image.jpg"
  },
  {
    id: 6,
    title: "The Future of Preventive Healthcare",
    excerpt: "Early detection saves lives and money. Explore how AI-powered health monitoring and predictive analytics are revolutionizing preventive care and catching problems before they start.",
    category: "Prevention",
    categoryColor: "bg-accent/10 text-accent",
    date: "Dec 3, 2024",
    image: "/analysis-image.jpg"
  }
];

export default function BlogSection() {
  const [, navigate] = useLocation();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      updateScrollButtons();
      container.addEventListener('scroll', updateScrollButtons);
      window.addEventListener('resize', updateScrollButtons);
      
      return () => {
        container.removeEventListener('scroll', updateScrollButtons);
        window.removeEventListener('resize', updateScrollButtons);
      };
    }
  }, []);
  return (
    <section id="blog" className="full-width-bg section-spacing relative" style={{ background: 'linear-gradient(135deg, #e8e5e2 0%, #d4d0cc 100%)' }}>
      {/* Top gradient fade */}
      <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none z-10"
           style={{
             background: 'linear-gradient(to bottom, rgba(248,247,245,0.95) 0%, rgba(248,247,245,0.7) 25%, rgba(248,247,245,0.3) 50%, rgba(248,247,245,0.1) 75%, transparent 100%)'
           }}></div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10"
           style={{
             background: 'linear-gradient(to top, rgba(248,247,245,0.95) 0%, rgba(248,247,245,0.7) 25%, rgba(248,247,245,0.3) 50%, rgba(248,247,245,0.1) 75%, transparent 100%)'
           }}></div>
      
      <div className="container relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
          style={{ marginBottom: 'var(--space-3xl)' }}
        >
          <h2 className="text-3xl md:text-4xl font-light" style={{ color: '#000000', marginBottom: 'var(--space-lg)' }}>
            Personalized Health Insights
          </h2>
          <p className="text-lg font-light" style={{ color: '#000000', maxWidth: '48rem', margin: '0 auto' }}>
            Discover how modern science meets traditional wisdom to create health plans that actually work for your lifestyle
          </p>
        </motion.div>
        
        <div>
          {/* Scrollable container */}
          <div 
            ref={scrollContainerRef}
            className="overflow-x-auto scrollbar-hide mb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <style>{`
              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            <div className="flex gap-6 md:gap-8 pb-4" style={{ width: 'max-content' }}>
              {blogPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="h-full flex-shrink-0 w-80"
                >
                  <Card 
                    className="bg-white overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border-0 h-full relative group cursor-pointer"
                    onClick={() => navigate(`/article/${post.id}`)}
                  >
                    <div 
                      className="relative bg-cover bg-center bg-no-repeat h-full flex flex-col justify-end transition-all duration-300"
                      style={{ 
                        backgroundImage: `linear-gradient(to top, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.5) 25%, rgba(255,255,255,0.1) 50%, transparent 100%), url(${post.image})`,
                        minHeight: '400px'
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/30 to-transparent group-hover:from-white/95 group-hover:via-white/60 group-hover:to-white/10 transition-all duration-300"></div>
                      <CardContent className="relative z-10 p-4 md:p-6 bg-gradient-to-t from-white/95 via-white/80 to-transparent backdrop-blur-sm transition-all duration-300 group-hover:from-white/98 group-hover:via-white/95 group-hover:to-white/40"
                        style={{ 
                          maxHeight: '40%',
                          transition: 'all 0.3s ease-in-out'
                        }}
                      >
                        <style>{`
                          .group:hover .line-clamp-2 {
                            -webkit-line-clamp: unset;
                            overflow: visible;
                          }
                          .group:hover {
                            height: auto !important;
                          }
                          .group:hover .relative.z-10 {
                            max-height: none !important;
                            height: auto !important;
                          }
                        `}</style>
                        <div className="flex items-center justify-between mb-2 transition-all duration-300">
                          <Badge className={`${post.categoryColor} text-xs`}>
                            {post.category}
                          </Badge>
                          <span className="text-black text-xs opacity-80">
                            {post.date}
                          </span>
                        </div>
                        <h3 className="text-black mb-2 text-sm md:text-base font-semibold leading-tight">
                          {post.title}
                        </h3>
                        <p className="text-black mb-3 text-xs md:text-sm leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                          {post.excerpt}
                        </p>
                      </CardContent>
                    </div>
                  </Card>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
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
