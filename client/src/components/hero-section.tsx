import { Button } from "@/components/ui/button";
import { Rocket, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
      ></div>
      <div className="absolute inset-0 bg-black opacity-20"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 font-serif-modern">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Guiding Your Wellness Effortlessly
              </span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed font-inter">
              No time for health? Ziqsy syncs with your life - "Dynamic plans that follow your routine, not fight it"
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                onClick={() => scrollToSection("early-access")}
                className="bg-primary text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-[#7e5b48] transition-all transform hover:scale-105 shadow-lg h-auto"
              >
                <Rocket className="mr-2 h-5 w-5" />
                Join Early Access
              </Button>
              <Button 
                onClick={() => scrollToSection("videos")}
                variant="outline"
                className="bg-white/80 backdrop-blur text-slate-700 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white transition-all border border-slate-200 h-auto"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800" 
                alt="Modern health app interface mockup" 
                className="rounded-3xl shadow-2xl w-80 h-auto transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold animate-pulse">
                Coming Soon
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
