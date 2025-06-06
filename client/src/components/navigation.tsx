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
        className="text-slate-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors font-inter"
      >
        Features
      </button>
      <button
        onClick={() => scrollToSection("videos")}
        className="text-slate-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors font-inter"
      >
        Videos
      </button>
      <button
        onClick={() => scrollToSection("blog")}
        className="text-slate-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors font-inter"
      >
        Blog
      </button>
      <Button
        onClick={() => scrollToSection("early-access")}
        className="bg-primary text-white hover:bg-[#7e5b48] font-inter font-bold"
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
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-georgia">
              Ziqsy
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
