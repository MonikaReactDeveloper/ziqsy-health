// // import { Button } from "@/components/ui/button";
// // import { Twitter, Instagram, Linkedin, Mail, Github } from "lucide-react";
// // import medicineBackground from "@assets/medicine-5068385_1280_1749580559703.jpg";

// // export default function Footer() {
// //   const scrollToSection = (sectionId: string) => {
// //     const element = document.getElementById(sectionId);
// //     if (element) {
// //       element.scrollIntoView({ behavior: "smooth" });
// //     }
// //   };

// //   const scrollToSectionWithPreselect = (sectionId: string, preselect: string) => {
// //     const element = document.getElementById(sectionId);
// //     if (element) {
// //       // Dispatch a custom event with the preselect data
// //       window.dispatchEvent(new CustomEvent('preselectInterest', { detail: preselect }));
      
// //       element.scrollIntoView({ behavior: "smooth" });
// //     }
// //   };

// //   return (
// //     <footer className="footer-ash-black text-white py-16">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
// //           {/* Brand Section */}
// //           <div className="col-span-1 md:col-span-2 relative overflow-hidden rounded-lg">
// //             {/* Background Image for Brand Section Only */}
// //             <div 
// //               className="absolute inset-0 z-0"
// //               style={{
// //                 backgroundImage: `url(${medicineBackground})`,
// //                 backgroundSize: 'cover',
// //                 backgroundPosition: 'center',
// //                 transform: 'scale(1.05)'
// //               }}
// //             />
// //             <div className="relative z-10 p-6 h-full flex flex-col">
// //               <div className="flex-grow">
// //                 <h3 className="text-2xl font-bold text-white font-serif-modern flex items-center mb-4">
// //                 <span>Z</span><span className="relative inline-block w-2.5 h-5">
// //                   <svg className="absolute inset-0 w-full h-full" viewBox="0 0 12 24" fill="none">
// //                     {/* DNA double helix with more pronounced twisting */}
// //                     <path d="M2 0 Q6 3 10 6 Q6 9 2 12 Q6 15 10 18 Q6 21 2 24" 
// //                           stroke="#ffffff" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
// //                     <path d="M10 0 Q6 3 2 6 Q6 9 10 12 Q6 15 2 18 Q6 21 10 24" 
// //                           stroke="#ffffff" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
// //                     {/* Base pair rungs with slight curves */}
// //                     <path d="M4 3 Q6 2.8 8 3" stroke="#ffffff" strokeWidth="0.8" opacity="0.8" fill="none"/>
// //                     <path d="M6 6 Q6 5.8 6 6" stroke="#ffffff" strokeWidth="0.8" opacity="0.8" fill="none"/>
// //                     <path d="M4 9 Q6 9.2 8 9" stroke="#ffffff" strokeWidth="0.8" opacity="0.8" fill="none"/>
// //                     <path d="M6 12 Q6 11.8 6 12" stroke="#ffffff" strokeWidth="0.8" opacity="0.8" fill="none"/>
// //                     <path d="M4 15 Q6 14.8 8 15" stroke="#ffffff" strokeWidth="0.8" opacity="0.8" fill="none"/>
// //                     <path d="M6 18 Q6 18.2 6 18" stroke="#ffffff" strokeWidth="0.8" opacity="0.8" fill="none"/>
// //                     <path d="M4 21 Q6 21.2 8 21" stroke="#ffffff" strokeWidth="0.8" opacity="0.8" fill="none"/>
// //                     {/* Junction points */}
// //                     <circle cx="4" cy="3" r="0.4" fill="#ffffff"/>
// //                     <circle cx="8" cy="3" r="0.4" fill="#ffffff"/>
// //                     <circle cx="6" cy="6" r="0.4" fill="#ffffff"/>
// //                     <circle cx="4" cy="9" r="0.4" fill="#ffffff"/>
// //                     <circle cx="8" cy="9" r="0.4" fill="#ffffff"/>
// //                     <circle cx="6" cy="12" r="0.4" fill="#ffffff"/>
// //                     <circle cx="4" cy="15" r="0.4" fill="#ffffff"/>
// //                     <circle cx="8" cy="15" r="0.4" fill="#ffffff"/>
// //                     <circle cx="6" cy="18" r="0.4" fill="#ffffff"/>
// //                     <circle cx="4" cy="21" r="0.4" fill="#ffffff"/>
// //                     <circle cx="8" cy="21" r="0.4" fill="#ffffff"/>
// //                   </svg>
// //                 </span><span>QSY</span>
// //               </h3>
// //               <p className="text-white mb-4 max-w-md italic text-sm">
// //                 Empowering individuals to take control of their health journey through intelligent technology and personalized insights.
// //               </p>
// //               </div>
// //               <div className="flex space-x-4 mt-auto">
// //                 <Button 
// //                   variant="ghost" 
// //                   size="icon" 
// //                   className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
// //                 >
// //                   <Twitter className="h-5 w-5" />
// //                 </Button>
// //                 <Button 
// //                   variant="ghost" 
// //                   size="icon" 
// //                   className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
// //                 >
// //                   <Instagram className="h-5 w-5" />
// //                 </Button>
// //                 <Button 
// //                   variant="ghost" 
// //                   size="icon" 
// //                   className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
// //                 >
// //                   <Linkedin className="h-5 w-5" />
// //                 </Button>
// //                 <Button 
// //                   variant="ghost" 
// //                   size="icon" 
// //                   className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
// //                 >
// //                   <Github className="h-5 w-5" />
// //                 </Button>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Product Section */}
// //           <div>
// //             <h4 className="text-lg font-semibold mb-4">Product</h4>
// //             <ul className="space-y-2">
// //               <li><button onClick={() => scrollToSection("features")} className="text-white hover:text-gray-300 text-sm transition-colors">Features</button></li>
// //               <li><button className="text-gray-400 hover:text-white text-sm transition-colors">Pricing</button></li>
// //               <li><button className="text-gray-400 hover:text-white text-sm transition-colors">API</button></li>
// //               <li><button className="text-gray-400 hover:text-white text-sm transition-colors">Integrations</button></li>
// //               <li><button className="text-gray-400 hover:text-white text-sm transition-colors">Documentation</button></li>
// //             </ul>
// //           </div>

// //           {/* Company Section */}
// //           <div>
// //             <h4 className="text-lg font-semibold mb-4">Company</h4>
// //             <ul className="space-y-2">
// //               <li><button onClick={() => scrollToSection("blog")} className="text-gray-400 hover:text-white text-sm transition-colors">Blog</button></li>
// //               <li><button className="text-gray-400 hover:text-white text-sm transition-colors">Careers</button></li>
// //               <li><button className="text-white hover:text-gray-300 text-sm transition-colors">About Us</button></li>
// //               <li><button onClick={() => scrollToSectionWithPreselect("early-access", "contact")} className="text-white hover:text-gray-300 text-sm transition-colors">Contact</button></li>
// //               <li><button onClick={() => scrollToSectionWithPreselect("early-access", "investor")} className="text-white hover:text-gray-300 text-sm transition-colors">Investors</button></li>
// //             </ul>
// //           </div>
// //         </div>
        
// //         <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
// //           <p className="text-white text-sm">© 2024 Ziqsy. All rights reserved.</p>
// //           <div className="flex space-x-6 mt-4 md:mt-0">
// //             <button className="text-white hover:text-gray-300 text-sm transition-colors">
// //               Privacy Policy
// //             </button>
// //             <button className="text-white hover:text-gray-300 text-sm transition-colors">
// //               Terms of Service
// //             </button>
// //             <button className="text-white hover:text-gray-300 text-sm transition-colors">
// //               Cookie Policy
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </footer>
// //   );
// // }
// "use client";
// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Twitter, Instagram, Linkedin, Github } from "lucide-react";
// import medicineBackground from "@assets/medicine-5068385_1280_1749580559703.jpg";

// export default function Footer() {
//   const [showLaunchModal, setShowLaunchModal] = useState(false);

//   const scrollToSection = (sectionId: string) => {
//     const element = document.getElementById(sectionId);
//     if (element) element.scrollIntoView({ behavior: "smooth" });
//   };

//   const scrollToSectionWithPreselect = (sectionId: string, preselect: string) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       window.dispatchEvent(new CustomEvent("preselectInterest", { detail: preselect }));
//       element.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   const handleLaunchingSoon = () => {
//     setShowLaunchModal(true);
//     setTimeout(() => setShowLaunchModal(false), 4000); // auto close after 2.5 sec
//   };

//   return (
//     <footer className="footer-ash-black text-white py-16 relative">
//       {/* === Launching Soon Popup === */}
//       {showLaunchModal && (
//         <div className="fixed inset-0 flex items-center justify-center z-50">
//           <div className="bg-black bg-opacity-60 absolute inset-0" />
//           <div className="relative z-10 bg-white text-black px-8 py-6 rounded-2xl shadow-xl animate-fadeIn">
//             <h3 className="text-xl font-semibold text-center mb-2">🚀 Launching Soon!</h3>
//             <p className="text-sm text-gray-700 text-center">
//               This feature will be available shortly. Stay tuned!
//             </p>
//           </div>
//         </div>
//       )}

//       {/* === Footer Content === */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
//           {/* Brand Section */}
//           <div className="col-span-1 md:col-span-2 relative overflow-hidden rounded-lg">
//             <div
//               className="absolute inset-0 z-0"
//               style={{
//                 backgroundImage: `url(${medicineBackground})`,
//                 backgroundSize: "cover",
//                 backgroundPosition: "center",
//                 transform: "scale(1.05)",
//               }}
//             />
//             <div className="relative z-10 p-6 h-full flex flex-col">
//               <div className="flex-grow">
//                 <h3 className="text-2xl font-bold text-white font-serif-modern flex items-center mb-4">
//                   <span>Z</span>
//                   <span className="relative inline-block w-2.5 h-5">
//                     {/* DNA logo */}
//                     <svg className="absolute inset-0 w-full h-full" viewBox="0 0 12 24" fill="none">
//                       <path d="M2 0 Q6 3 10 6 Q6 9 2 12 Q6 15 10 18 Q6 21 2 24"
//                         stroke="#ffffff" strokeWidth="1.2" fill="none" strokeLinecap="round" />
//                       <path d="M10 0 Q6 3 2 6 Q6 9 10 12 Q6 15 2 18 Q6 21 10 24"
//                         stroke="#ffffff" strokeWidth="1.2" fill="none" strokeLinecap="round" />
//                     </svg>
//                   </span>
//                   <span>QSY</span>
//                 </h3>
//                 <p className="text-white mb-4 max-w-md italic text-sm">
//                   Empowering individuals to take control of their health journey through
//                   intelligent technology and personalized insights.
//                 </p>
//               </div>
//               {/* <div className="flex space-x-4 mt-auto">
//                 {[Twitter, Instagram, Linkedin, Github].map((Icon, idx) => (
//                   <Button
//                     key={idx}
//                     variant="ghost"
//                     size="icon"
//                     className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
//                   >
//                     <Icon className="h-5 w-5" />
//                   </Button>
//                 ))}
//               </div> */}
//               <div className="flex space-x-4 mt-auto">
//   <a
//     href="https://twitter.com/yourprofile"
//     target="_blank"
//     rel="noopener noreferrer"
//     aria-label="Twitter"
//   >
//     <Button
//       variant="ghost"
//       size="icon"
//       className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
//     >
//       <Twitter className="h-5 w-5" />
//     </Button>
//   </a>

//   <a
//     href="https://www.instagram.com/Ziqsyltd/?igsh=ZzFtc3RjdHFpcTF5#"
//     target="_blank"
//     rel="noopener noreferrer"
//     aria-label="Instagram"
//   >
//     <Button
//       variant="ghost"
//       size="icon"
//       className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
//     >
//       <Instagram className="h-5 w-5" />
//     </Button>
//   </a>

//   <a
//     href="https://www.linkedin.com/company/Ziqsyltd/"
//     target="_blank"
//     rel="noopener noreferrer"
//     aria-label="LinkedIn"
//   >
//     <Button
//       variant="ghost"
//       size="icon"
//       className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
//     >
//       <Linkedin className="h-5 w-5" />
//     </Button>
//   </a>

//   <a
//     href="https://github.com/yourorg"
//     target="_blank"
//     rel="noopener noreferrer"
//     aria-label="GitHub"
//   >
//     <Button
//       variant="ghost"
//       size="icon"
//       className="text-slate-800 hover:text-slate-600 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-md"
//     >
//       <Github className="h-5 w-5" />
//     </Button>
//   </a>
// </div>

//             </div>
//           </div>

//           {/* Product Section */}
//           <div>
//             <h4 className="text-lg font-semibold mb-4">Product</h4>
//             <ul className="space-y-2">
//               <li><button onClick={() => scrollToSection("features")} className="text-white hover:text-gray-300 text-sm transition-colors">Features</button></li>
//               <li><button onClick={handleLaunchingSoon} className="text-gray-400 hover:text-white text-sm transition-colors">Pricing</button></li>
//               <li><button onClick={handleLaunchingSoon} className="text-gray-400 hover:text-white text-sm transition-colors">API</button></li>
//               <li><button onClick={handleLaunchingSoon} className="text-gray-400 hover:text-white text-sm transition-colors">Integrations</button></li>
//               <li><button onClick={handleLaunchingSoon} className="text-gray-400 hover:text-white text-sm transition-colors">Documentation</button></li>
//             </ul>
//           </div>

//           {/* Company Section */}
//           <div>
//             <h4 className="text-lg font-semibold mb-4">Company</h4>
//             <ul className="space-y-2">
//               <li><button onClick={() => scrollToSection("blog")} className="text-gray-400 hover:text-white text-sm transition-colors">Blog</button></li>
//               <li><button onClick={handleLaunchingSoon} className="text-gray-400 hover:text-white text-sm transition-colors">Careers</button></li>
//               <li><button onClick={handleLaunchingSoon} className="text-white hover:text-gray-300 text-sm transition-colors">About Us</button></li>
//               <li><button onClick={() => scrollToSectionWithPreselect("early-access", "contact")} className="text-white hover:text-gray-300 text-sm transition-colors">Contact</button></li>
//               <li><button onClick={() => scrollToSectionWithPreselect("early-access", "investor")} className="text-white hover:text-gray-300 text-sm transition-colors">Investors</button></li>
//             </ul>
//           </div>
//         </div>

//         <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
//           <p className="text-white text-sm">© 2024 Ziqsy. All rights reserved.</p>
//           <div className="flex space-x-6 mt-4 md:mt-0">
//             {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
//               <button
//                 key={item}
//                 onClick={handleLaunchingSoon}
//                 className="text-white hover:text-gray-300 text-sm transition-colors"
//               >
//                 {item}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Tailwind animation for popup */}
//       <style jsx>{`
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(10px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fadeIn {
//           animation: fadeIn 0.4s ease-in-out;
//         }
//       `}</style>
//     </footer>
//   );
// }
"use client";

import { Twitter, Instagram, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-[#0f1220] via-[#15192c] to-[#0b0e1a] text-white overflow-hidden">
      {/* Watermark */}
      <div className="absolute bottom-[-60px] left-1/2 -translate-x-1/2 text-[18rem] font-bold text-white/5 select-none pointer-events-none">
        ZIQSY
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1 space-y-5">
              <img
              src="/ziqsylogo1.png"
              alt="ziqsy logo"
              className="h-16 w-auto object-contain" // ✅ perfect fit
            />
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Empowering individuals to take control of their health journey
              through intelligent technology and personalized insights.
            </p>
          </div>

          {/* Divisions */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest text-white/80 mb-5">
              DIVISIONS
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              {["Features", "Pricing", "API", "Integrations", "Documentation"].map(
                (item) => (
                  <li key={item} className="hover:text-white transition">
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest text-white/80 mb-5">
              COMPANY
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              {["About Us", "Blogs", "Careers", "Contact", "Investors"].map(
                (item) => (
                  <li key={item} className="hover:text-white transition">
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest text-white/80 mb-5">
              CONTACT
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>London, United Kingdom</li>
              <li>info@ziqsylabs.com</li>
              <li>Phone: +44 20 1234 5678</li>
            </ul>

            {/* Socials */}
            <div className="flex gap-4 mt-6">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/50">
            © 2024 Ziqsy. All rights reserved.
          </p>

          <div className="flex gap-6 text-xs text-white/60">
            <span className="hover:text-white transition cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-white transition cursor-pointer">
              Terms & Conditions
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
