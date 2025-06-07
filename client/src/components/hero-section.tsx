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
    <section className="full-width-bg section-spacing bg-white">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-pure-black content-spacing">
            Guiding Your Wellness{" "}
            <span className="bg-gradient-to-r from-[#d3a38c] to-[#7e5b48] bg-clip-text text-transparent">
              Effortlessly
            </span>
          </h1>
          <p className="text-pure-black content-spacing max-w-3xl mx-auto">
            No time for health? Ziqsy syncs with your life - Dynamic plans that follow your routine, not fight it
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              onClick={() => scrollToSection("early-access")}
              className="bg-primary text-pure-white px-8 py-4 text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              <Rocket className="mr-2 h-5 w-5" />
              Join Early Access
            </Button>
            <Button 
              onClick={() => scrollToSection("videos")}
              variant="outline"
              className="border-black text-pure-black hover:bg-black hover:text-pure-white px-8 py-4 text-lg transition-all"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
