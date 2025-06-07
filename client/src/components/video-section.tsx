import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play } from "lucide-react";
import { motion } from "framer-motion";
import tasksImage from "@assets/tasks-4026398_1280.jpg";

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
      style={{ background: 'linear-gradient(135deg, #ede8e0 0%, #d9cfc4 100%)' }}
    >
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
            See Ziqsy in Action.......Coming Soon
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
                src={tasksImage}
                alt="To-do list and task planning workspace" 
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h4 className="text-lg font-semibold mb-2">Your Health To-Do List, Simplified</h4>
                  <p className="text-sm opacity-90">Transform overwhelming health goals into manageable daily actions</p>
                </div>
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
                    <h4 className="text-black text-sm md:text-base font-semibold leading-tight mb-3">
                      {card.title}
                    </h4>
                    <p className="text-black/70 text-xs md:text-sm leading-relaxed">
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
