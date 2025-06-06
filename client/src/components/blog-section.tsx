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
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300"
  },
  {
    id: 2,
    title: "The Future of Biomarker-Based Medicine",
    excerpt: "How combining traditional wisdom from Ayurveda and TCM with modern genetics creates precision health plans tailored to you.",
    category: "Science",
    categoryColor: "bg-secondary/10 text-secondary",
    date: "Dec 12, 2024",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300"
  },
  {
    id: 3,
    title: "Beyond Wearables: Visual Health Analysis",
    excerpt: "Advanced imaging and AI-powered visual analysis reveal health patterns that traditional tracking methods miss entirely.",
    category: "Technology",
    categoryColor: "bg-accent/10 text-accent",
    date: "Dec 10, 2024",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300"
  }
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4 font-serif-modern">
            Personalized Health Insights
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto font-inter">
            Discover how modern science meets traditional wisdom to create health plans that actually work for your lifestyle
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-neutral overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border-0">
                <div className="relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge className={post.categoryColor}>
                      {post.category}
                    </Badge>
                    <span className="text-slate-500 text-sm font-inter">
                      {post.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3 font-serif-modern">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 mb-4 font-inter">
                    {post.excerpt}
                  </p>
                  <button className="text-primary font-semibold hover:text-[#7e5b48] transition-colors flex items-center font-inter font-bold">
                    Read More <ArrowRight className="ml-1 h-4 w-4" />
                  </button>
                </CardContent>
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
