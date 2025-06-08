import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Target, BarChart3, TestTube, Settings } from "lucide-react";
import { motion } from "framer-motion";

const keyFeatures = [
  {
    id: "tracking",
    icon: Calendar,
    title: "No Manual Tracking",
    description: "No manual tracking or reminders",
    details: "Ziqsy automatically tracks your health metrics through smart integrations with wearables, apps, and lab results. Your data flows seamlessly without any effort from you.",
    color: "bg-gradient-to-br from-blue-500 to-blue-600"
  },
  {
    id: "scheduling",
    icon: Settings,
    title: "Auto-Updating Plans",
    description: "Auto-updating plans that fit your schedule",
    details: "Your health plan adapts in real-time based on your lifestyle, schedule changes, and progress. No rigid routines - just intelligent adjustments that work with your life.",
    color: "bg-gradient-to-br from-purple-500 to-purple-600"
  },
  {
    id: "progress",
    icon: BarChart3,
    title: "Clear Progress Scores",
    description: "Goal progress shown with clear scores",
    details: "Transform complex health data into simple, actionable scores. See exactly how you're progressing toward your goals with clear metrics that actually matter.",
    color: "bg-gradient-to-br from-green-500 to-green-600"
  },
  {
    id: "testing",
    icon: TestTube,
    title: "Effortless Testing",
    description: "Effortless test booking and results",
    details: "Book lab tests with one click and get results automatically integrated into your health plan. No more waiting rooms or confusing lab reports.",
    color: "bg-gradient-to-br from-orange-500 to-orange-600"
  },
  {
    id: "adaptation",
    icon: Target,
    title: "Adaptive Lifestyle",
    description: "Lifestyle plans adapt automatically",
    details: "Your recommendations evolve with your changing needs, preferences, and life circumstances. The system learns what works for you and optimizes accordingly.",
    color: "bg-gradient-to-br from-red-500 to-red-600"
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="full-width-bg section-spacing" style={{ background: 'linear-gradient(135deg, #f5f4f2 0%, #ebe8e4 100%)' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
          style={{ marginBottom: 'var(--space-3xl)' }}
        >
          <h2 className="text-3xl md:text-4xl font-light" style={{ color: '#000000', marginBottom: 'var(--space-lg)' }}>
            Effortless Health Optimization
          </h2>
          <p className="text-lg font-light" style={{ color: '#000000', maxWidth: '48rem', margin: '0 auto' }}>
            Your complete health system that works automatically in the background
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <Tabs defaultValue="tracking" className="w-full">
            <TabsList className="grid w-full grid-cols-5 bg-white/50 backdrop-blur-sm border border-white/20 rounded-xl p-1">
              {keyFeatures.map((feature) => (
                <TabsTrigger 
                  key={feature.id}
                  value={feature.id}
                  className="flex flex-col items-center gap-1 p-3 rounded-lg transition-all data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  <feature.icon className="h-4 w-4" />
                  <span className="text-xs font-medium hidden sm:block">{feature.title}</span>
                </TabsTrigger>
              ))}
            </TabsList>
            
            <div className="mt-6">
              {keyFeatures.map((feature) => (
                <TabsContent key={feature.id} value={feature.id} className="mt-0">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
                      <CardContent className="p-8">
                        <div className="flex items-start gap-6">
                          <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center shadow-lg`}>
                            <feature.icon className="h-8 w-8 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-light text-black mb-2">
                              {feature.description}
                            </h3>
                            <p className="text-gray-600 text-lg leading-relaxed">
                              {feature.details}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </TabsContent>
              ))}
            </div>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}