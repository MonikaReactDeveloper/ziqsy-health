import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-[#d3a38c] to-[#7e5b48] bg-clip-text text-transparent mb-4 flex items-center">
              <span>Z</span><span className="relative inline-block w-3 h-6">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 12 24" fill="none">
                  {/* Left DNA strand */}
                  <path d="M3 1 Q4 4 3 7 Q2 10 3 13 Q4 16 3 19 Q2 22 3 25" 
                        stroke="url(#dnaGradientFooter)" strokeWidth="1.2" fill="none"/>
                  {/* Right DNA strand */}
                  <path d="M9 1 Q8 4 9 7 Q10 10 9 13 Q8 16 9 19 Q10 22 9 25" 
                        stroke="url(#dnaGradientFooter)" strokeWidth="1.2" fill="none"/>
                  {/* Base pairs */}
                  <line x1="3" y1="4" x2="9" y2="6" stroke="url(#dnaGradientFooter)" strokeWidth="1" opacity="0.7"/>
                  <line x1="3" y1="8" x2="9" y2="10" stroke="url(#dnaGradientFooter)" strokeWidth="1" opacity="0.7"/>
                  <line x1="3" y1="12" x2="9" y2="12" stroke="url(#dnaGradientFooter)" strokeWidth="1" opacity="0.7"/>
                  <line x1="3" y1="16" x2="9" y2="14" stroke="url(#dnaGradientFooter)" strokeWidth="1" opacity="0.7"/>
                  <line x1="3" y1="20" x2="9" y2="18" stroke="url(#dnaGradientFooter)" strokeWidth="1" opacity="0.7"/>
                  {/* Minor groove indicators */}
                  <circle cx="3" cy="5" r="0.6" fill="url(#dnaGradientFooter)" opacity="0.8"/>
                  <circle cx="9" cy="7" r="0.6" fill="url(#dnaGradientFooter)" opacity="0.8"/>
                  <circle cx="3" cy="13" r="0.6" fill="url(#dnaGradientFooter)" opacity="0.8"/>
                  <circle cx="9" cy="15" r="0.6" fill="url(#dnaGradientFooter)" opacity="0.8"/>
                  <circle cx="3" cy="21" r="0.6" fill="url(#dnaGradientFooter)" opacity="0.8"/>
                  <defs>
                    <linearGradient id="dnaGradientFooter" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#d3a38c"/>
                      <stop offset="100%" stopColor="#7e5b48"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span><span>qsy</span>
            </h3>
            <p className="text-slate-300 mb-6 max-w-md">
              Empowering individuals to take control of their health journey through intelligent technology and personalized insights.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="bg-slate-800 hover:bg-slate-700">
                <Twitter className="h-5 w-5 text-secondary" />
              </Button>
              <Button variant="ghost" size="icon" className="bg-slate-800 hover:bg-slate-700">
                <Linkedin className="h-5 w-5 text-secondary" />
              </Button>
              <Button variant="ghost" size="icon" className="bg-slate-800 hover:bg-slate-700">
                <Instagram className="h-5 w-5 text-secondary" />
              </Button>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button
                  onClick={() => scrollToSection("features")}
                  className="hover:text-white transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("videos")}
                  className="hover:text-white transition-colors"
                >
                  Demo
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors">
                  Pricing
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors">
                  API
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button
                  onClick={() => scrollToSection("blog")}
                  className="hover:text-white transition-colors"
                >
                  Blog
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors">
                  About
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors">
                  Careers
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">© 2024 Ziqsy. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button className="text-slate-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </button>
            <button className="text-slate-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
