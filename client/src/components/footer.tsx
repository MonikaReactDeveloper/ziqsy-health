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
            <h3 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4 font-georgia">
              Ziqsy
            </h3>
            <p className="text-slate-300 mb-6 max-w-md font-inter">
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
            <h4 className="text-lg font-semibold mb-4 font-inter">Product</h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button
                  onClick={() => scrollToSection("features")}
                  className="hover:text-white transition-colors font-inter"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("videos")}
                  className="hover:text-white transition-colors font-inter"
                >
                  Demo
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors font-inter">
                  Pricing
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors font-inter">
                  API
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 font-inter">Company</h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button
                  onClick={() => scrollToSection("blog")}
                  className="hover:text-white transition-colors font-inter"
                >
                  Blog
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors font-inter">
                  About
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors font-inter">
                  Careers
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors font-inter">
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm font-inter">© 2024 Ziqsy. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button className="text-slate-400 hover:text-white text-sm transition-colors font-inter">
              Privacy Policy
            </button>
            <button className="text-slate-400 hover:text-white text-sm transition-colors font-inter">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
