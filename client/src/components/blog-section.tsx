import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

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
  }
];

export default function BlogSection() {
  return (
    <section id="blog" className="full-width-bg section-spacing" style={{ background: 'linear-gradient(135deg, #e8e5e2 0%, #d4d0cc 100%)' }}>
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
            Personalized Health Insights
          </h2>
          <p style={{ color: '#000000', maxWidth: '48rem', margin: '0 auto' }}>
            Discover how modern science meets traditional wisdom to create health plans that actually work for your lifestyle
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
              <Card className="bg-white overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border-0 h-full relative">
                <div 
                  className="relative bg-cover bg-center bg-no-repeat h-full flex flex-col justify-end"
                  style={{ 
                    backgroundImage: `linear-gradient(to top, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.7) 40%, rgba(255,255,255,0.1) 100%), url(${post.image})`,
                    minHeight: '400px'
                  }}
                >
                  <CardContent style={{ padding: 'var(--space-lg)', background: 'linear-gradient(to top, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.85) 70%, rgba(255,255,255,0.3) 100%)', backdropFilter: 'blur(5px)' }}>
                    <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-md)' }}>
                      <Badge className={post.categoryColor}>
                        {post.category}
                      </Badge>
                      <span style={{ color: '#000000', fontSize: '14px' }}>
                        {post.date}
                      </span>
                    </div>
                    <h3 style={{ color: '#000000', marginBottom: 'var(--space-md)', fontSize: '18px', fontWeight: '600' }}>
                      {post.title}
                    </h3>
                    <p style={{ color: '#000000', marginBottom: 'var(--space-lg)', fontSize: '14px', lineHeight: '1.6' }}>
                      {post.excerpt}
                    </p>
                    <button className="text-primary font-semibold hover:opacity-80 transition-colors flex items-center" style={{ color: 'hsl(var(--primary))' }}>
                      Read More <ArrowRight className="ml-1 h-4 w-4" />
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
