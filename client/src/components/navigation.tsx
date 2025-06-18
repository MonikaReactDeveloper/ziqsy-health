import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDarkBackground, setIsDarkBackground] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);

      // Detect background brightness
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      
      // Define section boundaries and their background colors
      const sections = [
        { start: 0, end: viewportHeight, isDark: true }, // Hero section
        { start: viewportHeight, end: viewportHeight * 2, isDark: false }, // How it Works
        { start: viewportHeight * 2, end: viewportHeight * 3, isDark: false }, // Segment Selector
        { start: viewportHeight * 3, end: viewportHeight * 4, isDark: false }, // Features
        { start: viewportHeight * 4, end: viewportHeight * 5, isDark: false }, // Why Ziqsy
        { start: viewportHeight * 5, end: viewportHeight * 6, isDark: false }, // Methodology (multi model approach)
        { start: viewportHeight * 6, end: viewportHeight * 7, isDark: false }, // Blog
        { start: viewportHeight * 7, end: viewportHeight * 8, isDark: false }, // Early access
      ];

      // Find current section
      const currentSection = sections.find(section => 
        scrollY >= section.start && scrollY < section.end
      );

      setIsDarkBackground(currentSection?.isDark ?? true);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initialize on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const CenterNavLinks = () => (
    <div className="hidden md:flex items-center space-x-8">
      <button
        onClick={() => scrollToSection("features")}
        className={`${isDarkBackground ? 'text-white hover:text-white/80' : 'text-black hover:text-black/80'} px-3 py-2 rounded-md transition-colors`}
        style={{ fontSize: '0.901rem' }}
      >
        Features
      </button>
      <button
        onClick={() => scrollToSection("methodology")}
        className={`${isDarkBackground ? 'text-white hover:text-white/80' : 'text-black hover:text-black/80'} px-3 py-2 rounded-md transition-colors`}
        style={{ fontSize: '0.901rem' }}
      >
        Why Ziqsy?
      </button>
      <button
        onClick={() => scrollToSection("blog")}
        className={`${isDarkBackground ? 'text-white hover:text-white/80' : 'text-black hover:text-black/80'} px-3 py-2 rounded-md transition-colors`}
        style={{ fontSize: '0.901rem' }}
      >
        Health Insights
      </button>
    </div>
  );

  const MobileNavLinks = () => (
    <>
      <button
        onClick={() => scrollToSection("features")}
        className="text-black hover:text-white px-3 py-2 rounded-md transition-colors"
        style={{ fontSize: '0.901rem' }}
      >
        Features
      </button>
      <button
        onClick={() => scrollToSection("methodology")}
        className="text-black hover:text-white px-3 py-2 rounded-md transition-colors"
        style={{ fontSize: '0.901rem' }}
      >
        Why Ziqsy?
      </button>
      <button
        onClick={() => scrollToSection("blog")}
        className="text-black hover:text-white px-3 py-2 rounded-md transition-colors"
        style={{ fontSize: '0.901rem' }}
      >
        Health Insights
      </button>
      <Button
        onClick={() => scrollToSection("early-access")}
        className="text-black transition-colors"
        style={{ backgroundColor: '#f5f4f2' }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#89735f';
          e.currentTarget.style.color = '#ffffff';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#f5f4f2';
          e.currentTarget.style.color = '#000000';
        }}
      >
        Join Beta
      </Button>
    </>
  );

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'backdrop-blur-md border-b border-black/10' 
          : 'border-b border-transparent'
      }`}
      style={{
        backgroundColor: scrolled 
          ? 'rgba(126, 91, 72, 0.15)' 
          : 'rgba(126, 91, 72, 0.05)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button 
              onClick={() => scrollToSection("hero")}
              className={`text-2xl font-bold ${isDarkBackground ? 'text-white' : 'text-black'} font-serif-modern flex items-center transition-colors hover:opacity-80`}
            >
              <span>Z</span><span className="relative inline-block w-2.5 h-5">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 12 24" fill="none">
                  {/* DNA double helix with more pronounced twisting */}
                  <path d="M2 0 Q6 3 10 6 Q6 9 2 12 Q6 15 10 18 Q6 21 2 24" 
                        stroke={isDarkBackground ? "#ffffff" : "#000000"} strokeWidth="1.2" fill="none" strokeLinecap="round"/>
                  <path d="M10 0 Q6 3 2 6 Q6 9 10 12 Q6 15 2 18 Q6 21 10 24" 
                        stroke={isDarkBackground ? "#ffffff" : "#000000"} strokeWidth="1.2" fill="none" strokeLinecap="round"/>
                  {/* Base pair rungs with slight curves */}
                  <path d="M4 3 Q6 2.8 8 3" stroke={isDarkBackground ? "#ffffff" : "#000000"} strokeWidth="0.8" opacity="0.8" fill="none"/>
                  <path d="M6 6 Q6 5.8 6 6" stroke={isDarkBackground ? "#ffffff" : "#000000"} strokeWidth="0.8" opacity="0.8" fill="none"/>
                  <path d="M4 9 Q6 9.2 8 9" stroke={isDarkBackground ? "#ffffff" : "#000000"} strokeWidth="0.8" opacity="0.8" fill="none"/>
                  <path d="M6 12 Q6 11.8 6 12" stroke={isDarkBackground ? "#ffffff" : "#000000"} strokeWidth="0.8" opacity="0.8" fill="none"/>
                  <path d="M4 15 Q6 14.8 8 15" stroke={isDarkBackground ? "#ffffff" : "#000000"} strokeWidth="0.8" opacity="0.8" fill="none"/>
                  <path d="M6 18 Q6 18.2 6 18" stroke={isDarkBackground ? "#ffffff" : "#000000"} strokeWidth="0.8" opacity="0.8" fill="none"/>
                  <path d="M4 21 Q6 21.2 8 21" stroke={isDarkBackground ? "#ffffff" : "#000000"} strokeWidth="0.8" opacity="0.8" fill="none"/>
                  {/* Junction points */}
                  <circle cx="4" cy="3" r="0.4" fill={isDarkBackground ? "#ffffff" : "#000000"}/>
                  <circle cx="8" cy="3" r="0.4" fill={isDarkBackground ? "#ffffff" : "#000000"}/>
                  <circle cx="6" cy="6" r="0.4" fill={isDarkBackground ? "#ffffff" : "#000000"}/>
                  <circle cx="4" cy="9" r="0.4" fill={isDarkBackground ? "#ffffff" : "#000000"}/>
                  <circle cx="8" cy="9" r="0.4" fill={isDarkBackground ? "#ffffff" : "#000000"}/>
                  <circle cx="6" cy="12" r="0.4" fill={isDarkBackground ? "#ffffff" : "#000000"}/>
                  <circle cx="4" cy="15" r="0.4" fill={isDarkBackground ? "#ffffff" : "#000000"}/>
                  <circle cx="8" cy="15" r="0.4" fill={isDarkBackground ? "#ffffff" : "#000000"}/>
                  <circle cx="6" cy="18" r="0.4" fill={isDarkBackground ? "#ffffff" : "#000000"}/>
                  <circle cx="4" cy="21" r="0.4" fill={isDarkBackground ? "#ffffff" : "#000000"}/>
                  <circle cx="8" cy="21" r="0.4" fill={isDarkBackground ? "#ffffff" : "#000000"}/>
                </svg>
              </span><span>QSY</span>
            </button>
          </div>
          
          {/* Center Navigation */}
          <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:block">
            <CenterNavLinks />
          </div>

          {/* Desktop Join Beta Button */}
          <div className="hidden md:flex items-center">
            <Button
              onClick={() => scrollToSection("early-access")}
              className="rounded-full px-6 py-2 text-black transition-colors"
              style={{ backgroundColor: '#f5f4f2' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#89735f';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f5f4f2';
                e.currentTarget.style.color = '#000000';
              }}
            >
              Join Beta
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className={`h-6 w-6 ${isDarkBackground ? 'text-white' : 'text-black'} transition-colors`} />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  <MobileNavLinks />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
