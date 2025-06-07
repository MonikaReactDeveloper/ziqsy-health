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
      className="full-width-bg section-spacing bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&h=1200')"
      }}
    >
      <div className="absolute inset-0 bg-black/70"></div>
      <div className="container relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
          style={{ marginBottom: 'var(--space-3xl)' }}
        >
          <h2 style={{ color: '#ffffff', marginBottom: 'var(--space-lg)' }}>
            See Ziqsy in Action
          </h2>
          <p style={{ color: '#ffffff', maxWidth: '48rem', margin: '0 auto' }}>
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
                <Card className="bg-white shadow-md hover:shadow-lg transition-all">
                  <CardContent style={{ padding: 'var(--space-lg)' }}>
                    <h3 style={{ color: '#000000', marginBottom: 'var(--space-sm)' }}>
                      {card.title}
                    </h3>
                    <p style={{ color: '#000000' }}>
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
