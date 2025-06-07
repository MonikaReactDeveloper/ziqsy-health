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
        style={{ 
          background: 'transparent',
          border: 'none',
          color: '#737373',
          fontFamily: 'var(--font-primary)',
          fontWeight: 'var(--weight-normal)',
          fontSize: '15px',
          letterSpacing: '-0.01em',
          padding: '8px 16px',
          cursor: 'pointer',
          transition: 'color 0.2s ease'
        }}
        onMouseEnter={(e) => e.target.style.color = '#1a1a1a'}
        onMouseLeave={(e) => e.target.style.color = '#737373'}
      >
        Features
      </button>
      <button
        onClick={() => scrollToSection("blog")}
        style={{ 
          background: 'transparent',
          border: 'none',
          color: '#737373',
          fontFamily: 'var(--font-primary)',
          fontWeight: 'var(--weight-normal)',
          fontSize: '15px',
          letterSpacing: '-0.01em',
          padding: '8px 16px',
          cursor: 'pointer',
          transition: 'color 0.2s ease'
        }}
        onMouseEnter={(e) => e.target.style.color = '#1a1a1a'}
        onMouseLeave={(e) => e.target.style.color = '#737373'}
      >
        Research
      </button>
      <button
        onClick={() => scrollToSection("early-access")}
        className="btn btn-primary"
      >
        Get Started
      </button>
    </>
  );

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 style={{ 
              fontFamily: 'var(--font-primary)', 
              fontWeight: 'var(--weight-medium)',
              fontSize: '24px',
              color: '#1a1a1a',
              letterSpacing: '-0.01em',
              display: 'flex',
              alignItems: 'center'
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
                      <stop offset="0%" stopColor="#1a1a1a"/>
                      <stop offset="100%" stopColor="#1a1a1a"/>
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
