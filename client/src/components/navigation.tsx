import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const NavLinks = () => (
    <>
      <button
        onClick={() => scrollToSection("features")}
        className="text-slate-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
      >
        Features
      </button>
      <button
        onClick={() => scrollToSection("videos")}
        className="text-slate-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
      >
        Videos
      </button>
      <button
        onClick={() => scrollToSection("blog")}
        className="text-slate-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
      >
        Blog
      </button>
      <Button
        onClick={() => scrollToSection("early-access")}
        className="bg-primary text-white hover:bg-[#7e5b48]"
      >
        Join Beta
      </Button>
    </>
  );

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#d3a38c] to-[#7e5b48] bg-clip-text text-transparent font-serif-modern flex items-center">
              <span>Z</span><span className="relative inline-block w-2.5 h-5">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 12 24" fill="none">
                  {/* Left DNA strand */}
                  <path d="M3 1 Q4 4 3 7 Q2 10 3 13 Q4 16 3 19 Q2 22 3 25" 
                        stroke="url(#dnaGradient)" strokeWidth="1" fill="none"/>
                  {/* Right DNA strand */}
                  <path d="M9 1 Q8 4 9 7 Q10 10 9 13 Q8 16 9 19 Q10 22 9 25" 
                        stroke="url(#dnaGradient)" strokeWidth="1" fill="none"/>
                  {/* Base pairs */}
                  <line x1="3" y1="4" x2="9" y2="6" stroke="url(#dnaGradient)" strokeWidth="0.8" opacity="0.7"/>
                  <line x1="3" y1="8" x2="9" y2="10" stroke="url(#dnaGradient)" strokeWidth="0.8" opacity="0.7"/>
                  <line x1="3" y1="12" x2="9" y2="12" stroke="url(#dnaGradient)" strokeWidth="0.8" opacity="0.7"/>
                  <line x1="3" y1="16" x2="9" y2="14" stroke="url(#dnaGradient)" strokeWidth="0.8" opacity="0.7"/>
                  <line x1="3" y1="20" x2="9" y2="18" stroke="url(#dnaGradient)" strokeWidth="0.8" opacity="0.7"/>
                  {/* Minor groove indicators */}
                  <circle cx="3" cy="5" r="0.5" fill="url(#dnaGradient)" opacity="0.8"/>
                  <circle cx="9" cy="7" r="0.5" fill="url(#dnaGradient)" opacity="0.8"/>
                  <circle cx="3" cy="13" r="0.5" fill="url(#dnaGradient)" opacity="0.8"/>
                  <circle cx="9" cy="15" r="0.5" fill="url(#dnaGradient)" opacity="0.8"/>
                  <circle cx="3" cy="21" r="0.5" fill="url(#dnaGradient)" opacity="0.8"/>
                  <defs>
                    <linearGradient id="dnaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#d3a38c"/>
                      <stop offset="100%" stopColor="#7e5b48"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span><span>qsy</span>
            </h1>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLinks />
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  <NavLinks />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
