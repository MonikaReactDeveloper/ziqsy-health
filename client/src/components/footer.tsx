import { Button } from "@/components/ui/button";
import { Twitter, Instagram, Linkedin, Mail, Github } from "lucide-react";
import medicineBackground from "@assets/medicine-5068385_1280_1749580559703.jpg";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToSectionWithPreselect = (sectionId: string, preselect: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Dispatch a custom event with the preselect data
      window.dispatchEvent(new CustomEvent('preselectInterest', { detail: preselect }));
      
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2 relative overflow-hidden rounded-lg">
            {/* Background Image for Brand Section Only */}
            <div 
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: `url(${medicineBackground})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                transform: 'scale(1.05)'
              }}
            />
            <div className="relative z-10 p-6 h-full flex flex-col">
              <div className="flex-grow">
                <h3 className="text-3xl font-bold text-white mb-4 flex items-center">
                <span>Z</span><span className="relative inline-block w-3 h-6">
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 12 24" fill="none">
                    {/* DNA double helix with more pronounced twisting */}
                    <path d="M2 0 Q6 3 10 6 Q6 9 2 12 Q6 15 10 18 Q6 21 2 24" 
                          stroke="url(#dnaGradientFooter)" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
                    <path d="M10 0 Q6 3 2 6 Q6 9 10 12 Q6 15 2 18 Q6 21 10 24" 
                          stroke="url(#dnaGradientFooter)" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
                    {/* Base pair rungs with slight curves */}
                    <path d="M4 3 Q6 2.8 8 3" stroke="url(#dnaGradientFooter)" strokeWidth="1" opacity="0.8" fill="none"/>
                    <path d="M6 6 Q6 5.8 6 6" stroke="url(#dnaGradientFooter)" strokeWidth="1" opacity="0.8" fill="none"/>
                    <path d="M4 9 Q6 9.2 8 9" stroke="url(#dnaGradientFooter)" strokeWidth="1" opacity="0.8" fill="none"/>
                    <path d="M6 12 Q6 11.8 6 12" stroke="url(#dnaGradientFooter)" strokeWidth="1" opacity="0.8" fill="none"/>
                    <path d="M4 15 Q6 14.8 8 15" stroke="url(#dnaGradientFooter)" strokeWidth="1" opacity="0.8" fill="none"/>
                    <path d="M6 18 Q6 18.2 6 18" stroke="url(#dnaGradientFooter)" strokeWidth="1" opacity="0.8" fill="none"/>
                    <path d="M4 21 Q6 21.2 8 21" stroke="url(#dnaGradientFooter)" strokeWidth="1" opacity="0.8" fill="none"/>
                    {/* Junction points */}
                    <circle cx="4" cy="3" r="0.5" fill="url(#dnaGradientFooter)"/>
                    <circle cx="8" cy="3" r="0.5" fill="url(#dnaGradientFooter)"/>
                    <circle cx="6" cy="6" r="0.5" fill="url(#dnaGradientFooter)"/>
                    <circle cx="4" cy="9" r="0.5" fill="url(#dnaGradientFooter)"/>
                    <circle cx="8" cy="9" r="0.5" fill="url(#dnaGradientFooter)"/>
                    <circle cx="6" cy="12" r="0.5" fill="url(#dnaGradientFooter)"/>
                    <circle cx="4" cy="15" r="0.5" fill="url(#dnaGradientFooter)"/>
                    <circle cx="8" cy="15" r="0.5" fill="url(#dnaGradientFooter)"/>
                    <circle cx="6" cy="18" r="0.5" fill="url(#dnaGradientFooter)"/>
                    <circle cx="4" cy="21" r="0.5" fill="url(#dnaGradientFooter)"/>
                    <circle cx="8" cy="21" r="0.5" fill="url(#dnaGradientFooter)"/>
                    <defs>
                      <linearGradient id="dnaGradientFooter" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#d3a38c"/>
                        <stop offset="100%" stopColor="#7e5b48"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </span><span>QSY</span>
              </h3>
              <p className="text-slate-300 mb-4 max-w-md italic text-sm">
                Empowering individuals to take control of their health journey through intelligent technology and personalized insights.
              </p>
              </div>
              <div className="flex space-x-4 mt-auto">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
                >
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
                >
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
                >
                  <Linkedin className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
                >
                  <Github className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Product Section */}
          <div className="bg-slate-800 p-4 rounded-lg">
            <h4 className="text-lg font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li><button onClick={() => scrollToSection("features")} className="text-slate-400 hover:text-white text-sm transition-colors">Features</button></li>
              <li><button className="text-gray-500 hover:text-white text-sm transition-colors">Pricing</button></li>
              <li><button className="text-gray-500 hover:text-white text-sm transition-colors">API</button></li>
              <li><button className="text-gray-500 hover:text-white text-sm transition-colors">Integrations</button></li>
              <li><button className="text-gray-500 hover:text-white text-sm transition-colors">Documentation</button></li>
            </ul>
          </div>

          {/* Company Section */}
          <div className="bg-slate-800 p-4 rounded-lg">
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><button onClick={() => scrollToSection("blog")} className="text-gray-500 hover:text-white text-sm transition-colors">Blog</button></li>
              <li><button className="text-gray-500 hover:text-white text-sm transition-colors">Careers</button></li>
              <li><button className="text-slate-400 hover:text-white text-sm transition-colors">About Us</button></li>
              <li><button onClick={() => scrollToSectionWithPreselect("early-access", "contact")} className="text-slate-400 hover:text-white text-sm transition-colors">Contact</button></li>
              <li><button onClick={() => scrollToSectionWithPreselect("early-access", "investor")} className="text-slate-400 hover:text-white text-sm transition-colors">Investors</button></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">© 2024 Ziqsy. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button className="text-slate-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </button>
            <button className="text-slate-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </button>
            <button className="text-slate-400 hover:text-white text-sm transition-colors">
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
