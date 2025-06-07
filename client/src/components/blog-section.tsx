import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const blogPosts = [
  {
    id: 1,
    title: "Adaptive Health Plans That Follow Your Life",
    excerpt: "Discover how personalized wellness strategies seamlessly integrate with your daily routine for sustainable health outcomes.",
    category: "Wellness",
    categoryColor: "bg-white/80 text-black",
    date: "Dec 15, 2024",
    image: "@assets/diary-2116244_1280.jpg"
  },
  {
    id: 2,
    title: "Precision Medicine Through Biomarker Analysis",
    excerpt: "Advanced testing methods reveal unique health patterns, enabling targeted interventions for optimal wellness results.",
    category: "Science",
    categoryColor: "bg-white/80 text-black", 
    date: "Dec 12, 2024",
    image: "@assets/microscope-385364_1280.jpg"
  },
  {
    id: 3,
    title: "Visual Health Assessment Technology",
    excerpt: "Next-generation imaging analysis provides comprehensive health insights beyond traditional monitoring approaches.",
    category: "Innovation",
    categoryColor: "bg-white/80 text-black",
    date: "Dec 10, 2024", 
    image: "@assets/eye-2681783_1280.jpg"
  }
];

export default function BlogSection() {
  return (
    <section id="blog" className="section section-light full-width">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center content-block"
        >
          <h2 style={{ 
            fontFamily: 'var(--font-primary)',
            fontWeight: 'var(--weight-thin)',
            fontSize: 'clamp(32px, 6vw, 48px)',
            lineHeight: '1.2',
            letterSpacing: '-0.01em',
            color: '#000000',
            textAlign: 'center',
            marginBottom: 'var(--space-lg)'
          }}>
            Wellness Insights & Research
          </h2>
          <p style={{ 
            fontFamily: 'var(--font-primary)',
            fontWeight: 'var(--weight-thin)',
            fontSize: 'clamp(16px, 2.5vw, 18px)',
            lineHeight: '1.8',
            letterSpacing: '0.01em',
            color: '#000000',
            maxWidth: '600px', 
            margin: '0 auto'
          }}>
            Discover the latest advances in personalized wellness technology and adaptive health optimization.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-rows-1" style={{ gap: 'var(--space-3xl)' }}>
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Card className="bg-white overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border-0 h-full relative group">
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
                    <button className="text-primary font-medium hover:opacity-80 transition-opacity duration-300 flex items-center text-xs md:text-sm">
                      Read More <ArrowRight className="ml-1 h-3 w-3 md:h-4 md:w-4" />
                    </button>
                  </CardContent>
                </div>
              </Card>
            </motion.article>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button className="bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#7e5b48] transition-colors">
            View All Articles <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
