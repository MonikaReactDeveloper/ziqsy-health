import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play } from "lucide-react";
import { motion } from "framer-motion";

const videoCards = [
  {
    title: "Product Overview",
    description: "Get a comprehensive tour of Ziqsy's core features and capabilities."
  },
  {
    title: "Health Tracking Demo",
    description: "See how our advanced algorithms provide personalized health insights."
  },
  {
    title: "User Testimonials",
    description: "Real stories from our beta users about their health transformation."
  }
];

export default function VideoSection() {
  const handlePlayVideo = () => {
    // This would integrate with a video player like React Player
    alert("Video player would open here. Integration with React Player or similar library needed.");
  };

  return (
    <section 
      id="videos" 
      className="full-width-bg section-spacing relative"
      style={{ background: 'linear-gradient(135deg, #f8f7f5 0%, #ebe9e6 100%)' }}
    >
      {/* Top gradient fade from methodology */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[rgba(58,56,53,1)] to-transparent pointer-events-none z-10"></div>
      
      {/* Bottom gradient fade to blog */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[rgba(232,229,226,1)] to-transparent pointer-events-none z-10"></div>
      
      <div className="container relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
          style={{ marginBottom: 'var(--space-3xl)' }}
        >
          <h2 style={{ color: '#000000', marginBottom: 'var(--space-lg)' }}>
            See Ziqsy in Action
          </h2>
          <p style={{ color: '#000000', maxWidth: '48rem', margin: '0 auto' }}>
            Discover how Ziqsy transforms your health management experience
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center" style={{ gap: 'var(--space-xl)' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450" 
                alt="Health technology demonstration video thumbnail" 
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <Button
                  onClick={handlePlayVideo}
                  className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full w-20 h-20 hover:bg-white/30 transition-all p-0"
                >
                  <Play className="h-8 w-8 text-white ml-1" />
                </Button>
              </div>
            </div>
          </motion.div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
            {videoCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-0">
                  <CardContent style={{ padding: 'var(--space-lg)' }}>
                    <h3 className="text-black mb-3 text-lg font-semibold">
                      {card.title}
                    </h3>
                    <p className="text-black leading-relaxed">
                      {card.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
