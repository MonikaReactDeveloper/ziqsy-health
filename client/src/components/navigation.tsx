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
        className="btn-primary text-sm px-4 py-2"
        style={{ 
          background: 'transparent',
          border: 'none',
          color: '#000000',
          fontFamily: 'var(--font-primary)',
          fontWeight: 'var(--weight-thin)',
          letterSpacing: '0.5px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          minHeight: 'auto',
          padding: '8px 16px'
        }}
      >
        Features
      </button>
      <button
        onClick={() => scrollToSection("videos")}
        className="btn-primary text-sm px-4 py-2"
        style={{ 
          background: 'transparent',
          border: 'none',
          color: '#000000',
          fontFamily: 'var(--font-primary)',
          fontWeight: 'var(--weight-thin)',
          letterSpacing: '0.5px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          minHeight: 'auto',
          padding: '8px 16px'
        }}
      >
        Videos
      </button>
      <button
        onClick={() => scrollToSection("blog")}
        className="btn-primary text-sm px-4 py-2"
        style={{ 
          background: 'transparent',
          border: 'none',
          color: '#000000',
          fontFamily: 'var(--font-primary)',
          fontWeight: 'var(--weight-thin)',
          letterSpacing: '0.5px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          minHeight: 'auto',
          padding: '8px 16px'
        }}
      >
        Blog
      </button>
      <Button
        onClick={() => scrollToSection("early-access")}
        className="btn-primary"
        style={{ 
          background: 'transparent',
          border: '1px solid #000000',
          color: '#000000',
          fontFamily: 'var(--font-primary)',
          fontWeight: 'var(--weight-thin)',
          fontSize: '14px',
          letterSpacing: '1px',
          borderRadius: '0',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          minHeight: '40px',
          padding: '8px 24px'
        }}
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
            <h1 className="text-primary flex items-center" style={{ 
              fontFamily: 'var(--font-primary)', 
              fontWeight: 'var(--weight-ultra-thin)',
              fontSize: '28px',
              color: '#000000',
              letterSpacing: '2px'
            }}>
              <span>Z</span><span className="relative inline-block w-2.5 h-5">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 12 24" fill="none">
                  {/* DNA double helix with more pronounced twisting */}
                  <path d="M2 0 Q6 3 10 6 Q6 9 2 12 Q6 15 10 18 Q6 21 2 24" 
                        stroke="url(#dnaGradient)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
                  <path d="M10 0 Q6 3 2 6 Q6 9 10 12 Q6 15 2 18 Q6 21 10 24" 
                        stroke="url(#dnaGradient)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
                  {/* Base pair rungs with slight curves */}
                  <path d="M4 3 Q6 2.8 8 3" stroke="url(#dnaGradient)" strokeWidth="0.8" opacity="0.8" fill="none"/>
                  <path d="M6 6 Q6 5.8 6 6" stroke="url(#dnaGradient)" strokeWidth="0.8" opacity="0.8" fill="none"/>
                  <path d="M4 9 Q6 9.2 8 9" stroke="url(#dnaGradient)" strokeWidth="0.8" opacity="0.8" fill="none"/>
                  <path d="M6 12 Q6 11.8 6 12" stroke="url(#dnaGradient)" strokeWidth="0.8" opacity="0.8" fill="none"/>
                  <path d="M4 15 Q6 14.8 8 15" stroke="url(#dnaGradient)" strokeWidth="0.8" opacity="0.8" fill="none"/>
                  <path d="M6 18 Q6 18.2 6 18" stroke="url(#dnaGradient)" strokeWidth="0.8" opacity="0.8" fill="none"/>
                  <path d="M4 21 Q6 21.2 8 21" stroke="url(#dnaGradient)" strokeWidth="0.8" opacity="0.8" fill="none"/>
                  {/* Junction points */}
                  <circle cx="4" cy="3" r="0.4" fill="url(#dnaGradient)"/>
                  <circle cx="8" cy="3" r="0.4" fill="url(#dnaGradient)"/>
                  <circle cx="6" cy="6" r="0.4" fill="url(#dnaGradient)"/>
                  <circle cx="4" cy="9" r="0.4" fill="url(#dnaGradient)"/>
                  <circle cx="8" cy="9" r="0.4" fill="url(#dnaGradient)"/>
                  <circle cx="6" cy="12" r="0.4" fill="url(#dnaGradient)"/>
                  <circle cx="4" cy="15" r="0.4" fill="url(#dnaGradient)"/>
                  <circle cx="8" cy="15" r="0.4" fill="url(#dnaGradient)"/>
                  <circle cx="6" cy="18" r="0.4" fill="url(#dnaGradient)"/>
                  <circle cx="4" cy="21" r="0.4" fill="url(#dnaGradient)"/>
                  <circle cx="8" cy="21" r="0.4" fill="url(#dnaGradient)"/>
                  <defs>
                    <linearGradient id="dnaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#000000"/>
                      <stop offset="100%" stopColor="#000000"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span><span>QSY</span>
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
