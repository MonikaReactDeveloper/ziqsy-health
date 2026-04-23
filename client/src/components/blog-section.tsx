// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { ArrowRight, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
// import { motion } from "framer-motion";
// import { useLocation } from "wouter";
// import { useRef, useState, useEffect } from "react";

// const blogPosts = [
//   {
//     id: 1,
//     title: "How Ziqsy's Health Intelligence Predicted My Health Issue 6 Months Before My Doctor",
//     excerpt: "Real-world case study of AI-powered early detection preventing serious health complications through predictive analysis.",
//     category: "Prevention",
//     categoryColor: "bg-primary/10 text-primary",
//     date: "Dec 15, 2024",
//     image: "/diary-image.jpg"
//   },
//   {
//     id: 2,
//     title: "Why Your Health Plan Should Predict What Works Before You Try It",
//     excerpt: "Revolutionary approach to personalized health using predictive modeling and genetic analysis to eliminate trial-and-error.",
//     category: "Innovation",
//     categoryColor: "bg-secondary/10 text-secondary",
//     date: "Dec 12, 2024",
//     image: "/microscope-image.jpg"
//   },
//   {
//     id: 3,
//     title: "What Your Tongue Photo Reveals That $3,000 in Lab Tests Missed",
//     excerpt: "Traditional diagnostic techniques combined with AI visual analysis uncover health insights missed by conventional testing.",
//     category: "Technology",
//     categoryColor: "bg-accent/10 text-accent",
//     date: "Dec 10, 2024",
//     image: "/eye-image.jpg"
//   },
//   {
//     id: 4,
//     title: "How I Finally Found My Optimal Diet Using Genetic Heritage Analysis",
//     excerpt: "Personal journey of discovering the perfect nutrition plan through DNA analysis and cultural heritage optimization.",
//     category: "Genetics",
//     categoryColor: "bg-secondary/10 text-secondary",
//     date: "Dec 8, 2024",
//     image: "/stethoscope-image.jpg"
//   },
//   {
//     id: 5,
//     title: "How 3,000-Year-Old Ayurvedic Principles Fixed My Modern Health Problems",
//     excerpt: "Ancient wisdom meets modern science as traditional Ayurvedic practices solve contemporary health challenges.",
//     category: "Traditional Medicine",
//     categoryColor: "bg-primary/10 text-primary",
//     date: "Dec 5, 2024",
//     image: "/ayurveda-image.jpg"
//   },
//   {
//     id: 6,
//     title: "Why Health Intelligence Is the New Standard for Beauty Optimization",
//     excerpt: "Data-driven beauty enhancement using biomarkers and genetic analysis for lasting, measurable aesthetic improvements.",
//     category: "Beauty Tech",
//     categoryColor: "bg-accent/10 text-accent",
//     date: "Dec 3, 2024",
//     image: "/analysis-image.jpg"
//   }
// ];

// export default function BlogSection() {
//   const [, navigate] = useLocation();
//   const scrollContainerRef = useRef<HTMLDivElement>(null);
//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(true);

//   const updateScrollButtons = () => {
//     if (scrollContainerRef.current) {
//       const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
//       setCanScrollLeft(scrollLeft > 0);
//       setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
//     }
//   };

//   const scrollLeft = () => {
//     if (scrollContainerRef.current) {
//       scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
//     }
//   };

//   const scrollRight = () => {
//     if (scrollContainerRef.current) {
//       scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
//     }
//   };

//   useEffect(() => {
//     const container = scrollContainerRef.current;
//     if (container) {
//       updateScrollButtons();
//       container.addEventListener('scroll', updateScrollButtons);
//       window.addEventListener('resize', updateScrollButtons);
      
//       return () => {
//         container.removeEventListener('scroll', updateScrollButtons);
//         window.removeEventListener('resize', updateScrollButtons);
//       };
//     }
//   }, []);
//   return (
//     <section id="blog" className="full-width-bg section-spacing relative" style={{ background: '#f5f4f2', marginTop: '-10vh' }}>
      
//       <div className="container relative z-20">
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="text-center"
//           style={{ marginBottom: 'var(--space-3xl)' }}
//         >
//           <h2 className="text-3xl md:text-4xl font-light mb-4 md:mb-6" style={{ color: '#000000' }}>
//             Articles
//           </h2>
//           <p className="text-lg font-light" style={{ color: '#000000', maxWidth: '48rem', margin: '0 auto' }}>
//             Discover how modern science meets traditional wisdom to create health plans that actually work for your lifestyle
//           </p>
//         </motion.div>
        
//         <div>
//           {/* Scrollable container */}
//           <div 
//             ref={scrollContainerRef}
//             className="overflow-x-auto scrollbar-hide mb-4"
//             style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
//           >
//             <style>{`
//               .scrollbar-hide::-webkit-scrollbar {
//                 display: none;
//               }
//             `}</style>
//             <div className="flex gap-6 md:gap-8 pb-4" style={{ width: 'max-content' }}>
//               {blogPosts.map((post, index) => (
//                 <motion.article
//                   key={post.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.8, delay: index * 0.2 }}
//                   viewport={{ once: true }}
//                   className="h-full flex-shrink-0 w-80"
//                 >
//                   <Card 
//                     className="bg-white overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border-0 h-full relative group"
//                   >
//                     <div 
//                       className="relative bg-cover bg-center bg-no-repeat h-full flex flex-col justify-end transition-all duration-300"
//                       style={{ 
//                         backgroundImage: `linear-gradient(to top, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.5) 25%, rgba(255,255,255,0.1) 50%, transparent 100%), url(${post.image})`,
//                         minHeight: '400px'
//                       }}
//                     >
//                       <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/30 to-transparent group-hover:from-white/95 group-hover:via-white/60 group-hover:to-white/10 transition-all duration-300"></div>
                      
//                       {/* Northeast Arrow in Circle - appears on hover */}
//                       <div 
//                         className="absolute bottom-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
//                         onClick={() => navigate(`/article/${post.id}`)}
//                       >
//                         <div className="w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
//                           <ArrowUpRight className="w-4 h-4 text-white" />
//                         </div>
//                       </div>
//                       <CardContent className="relative z-10 p-4 md:p-6 bg-gradient-to-t from-white/95 via-white/80 to-transparent backdrop-blur-sm transition-all duration-300 group-hover:from-white/98 group-hover:via-white/95 group-hover:to-white/40"
//                         style={{ 
//                           maxHeight: '40%',
//                           transition: 'all 0.3s ease-in-out'
//                         }}
//                       >
//                         <style>{`
//                           .group:hover .line-clamp-2 {
//                             -webkit-line-clamp: unset;
//                             overflow: visible;
//                           }
//                           .group:hover {
//                             height: auto !important;
//                           }
//                           .group:hover .relative.z-10 {
//                             max-height: none !important;
//                             height: auto !important;
//                           }
//                         `}</style>
//                         <div className="flex items-center justify-between mb-2 transition-all duration-300">
//                           <Badge className={`${post.categoryColor} text-xs`}>
//                             {post.category}
//                           </Badge>
//                           <span className="text-black text-xs opacity-80">
//                             {post.date}
//                           </span>
//                         </div>
//                         <h3 className="text-black mb-2 text-sm md:text-base font-semibold leading-tight">
//                           {post.title}
//                         </h3>
//                         <p className="text-black mb-3 text-xs md:text-sm leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
//                           {post.excerpt}
//                         </p>
//                       </CardContent>
//                     </div>
//                   </Card>
//                 </motion.article>
//               ))}
//             </div>
//           </div>

//           {/* Navigation arrows */}
//           <div className="flex justify-center gap-4 mt-2">
//             <Button
//               onClick={scrollLeft}
//               variant="outline"
//               size="icon"
//               className={`bg-white border-gray-300 shadow-lg hover:bg-gray-50 transition-all ${
//                 !canScrollLeft ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl'
//               }`}
//               disabled={!canScrollLeft}
//             >
//               <ChevronLeft className="h-5 w-5 text-gray-700" />
//             </Button>

//             <Button
//               onClick={scrollRight}
//               variant="outline"
//               size="icon"
//               className={`bg-white border-gray-300 shadow-lg hover:bg-gray-50 transition-all ${
//                 !canScrollRight ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl'
//               }`}
//               disabled={!canScrollRight}
//             >
//               <ChevronRight className="h-5 w-5 text-gray-700" />
//             </Button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";
import { useLocation } from "wouter";

const articles = [
  {
    date: "Dec 15, 2024",
    title:
      "How Ziqsy’s Health Intelligence Predicted My Health Issue 6 Months Before My Doctor",
    description:
      "Real-world case study of AI-powered early detection preventing serious health complications through predictive analysis.",
    image: "/article1.jpg",
  },
  {
    date: "Dec 12, 2024",
    title:
      "Why Your Health Plan Should Predict What Works Before You Try It",
    description:
      "Revolutionary approach to personalized health modeling predicting outcomes to eliminate trial-and-error.",
    image: "/article2.jpg",
  },
];

export default function BlogSection() {
  
const [, setLocation] = useLocation();
  return (
    <section className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <span className="inline-block text-xs px-3 py-1 rounded-full border text-gray-500 mb-4">
              Blog
            </span>
            <h2 className="text-4xl font-light text-gray-900 mt-2">
              Articles
            </h2>
          </div>

          <div className="flex flex-col md:items-end gap-4">
            <p className="text-sm text-gray-500 max-w-md">
              Discover how modern science meets traditional wisdom to create
              health plans that actually work for your lifestyle.
            </p>
         <button
  onClick={() => setLocation("/article")}
  className="flex items-center gap-2 bg-[#2f4b6f] text-white px-5 py-2 text-sm"
>
  Explore All Articles →
</button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-12">
          {articles.map((article, index) => (
            <div
              key={index}
              className="relative rounded-2xl bg-[#f3f4f6] p-6 flex items-center justify-center"
            >
              {/* Image */}
              <div className="w-full h-[600px] rounded-xl overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Content Card */}
              <div className="absolute h-[530px] px-4 mx-6 my-6 bg-white rounded-xl shadow-xl p-6 w-[60%] md:w-[40%] right-6 bottom-6">
                <span className="text-xs text-gray-400 block mb-2">
                  {article.date}
                </span>

                <h3 className="text-sm font-semibold text-gray-900 leading-snug mb-2">
                  {article.title}
                </h3>

                <p className="text-xs text-gray-500 leading-relaxed mb-4">
                  {article.description}
                </p>

                <span className="text-xs font-medium text-[#2f4b6f] cursor-pointer">
                  Learn More →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
