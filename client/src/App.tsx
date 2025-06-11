import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Article from "@/pages/article";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/article/:id" component={Article} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Zap,
  Moon,
  Heart,
  Dumbbell,
  Menu,
  Star,
  ArrowRight,
  Check,
  Play
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-primary-green">InsideTracker</div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button type="button" className="text-gray-700 hover:text-accent-green font-medium">Plans</button>
              <button type="button" className="text-gray-700 hover:text-accent-green font-medium">Tour</button>
              <button type="button" className="text-gray-700 hover:text-accent-green font-medium">Science</button>
              <button type="button" className="text-gray-700 hover:text-accent-green font-medium">Support</button>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" className="text-gray-700">Log In</Button>
              <Button className="bg-accent-green hover:bg-accent-green/90">Start your membership</Button>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-gradient py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-primary-green leading-tight mb-6">
                Feel stronger.
                <br />
                Live longer.
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Blood test, DNA report, fitness tracker data. Reach your potential with the world's most comprehensive personalized health system.
              </p>
              <Button size="lg" className="bg-accent-green hover:bg-accent-green/90 text-white px-8 py-6 text-lg">
                Start your membership
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="relative">
              <img
                src="https://ext.same-assets.com/2518297708/3427197961.webp"
                alt="Health dashboard preview"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Join the community</h2>
          <p className="text-lg text-gray-600 mb-8">Be the first to know about new features, discounts, and product giveaways.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-green"
            />
            <Button className="bg-accent-green hover:bg-accent-green/90">Subscribe</Button>
          </div>
        </div>
      </section>

      {/* Health Intelligence Goals */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">What's Your Primary Health Intelligence Goal?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Choose your focus area and get personalized insights powered by your biomarkers & DNA.
              Each intelligence path is designed to optimize your specific health objectives.
            </p>
            <Button variant="outline" size="lg">Shop Intelligence Tests</Button>
          </div>

          {/* Circular Cycle Layout */}
          <div className="relative flex items-center justify-center min-h-[600px]">
            {/* Central Hub */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent-green to-primary-green flex items-center justify-center shadow-2xl z-10">
                <div className="text-center text-white">
                  <div className="text-2xl font-bold mb-1">Health</div>
                  <div className="text-sm">Intelligence</div>
                </div>
              </div>
            </div>

            {/* Circular Connection Lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 600">
              <circle
                cx="300"
                cy="300"
                r="200"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="2"
                strokeDasharray="5,5"
                className="opacity-60"
              />
            </svg>

            {/* Health Goals in Circular Formation */}
            {[
              {
                icon: Sparkles,
                label: "Beauty & Skin Intelligence",
                color: "#e91e63",
                angle: 0 // Top
              },
              {
                icon: Zap,
                label: "Performance & Energy Optimization",
                color: "#ff9800",
                angle: 72 // Top Right
              },
              {
                icon: Dumbbell,
                label: "Body Composition & Fitness",
                color: "#9c27b0",
                angle: 144 // Bottom Right
              },
              {
                icon: Heart,
                label: "Longevity & Aging Reversal",
                color: "#4caf50",
                angle: 216 // Bottom Left
              },
              {
                icon: Moon,
                label: "Sleep & Recovery Intelligence",
                color: "#3f51b5",
                angle: 288 // Top Left
              }
            ].map((goal, index) => {
              const radius = 200;
              const centerX = 300;
              const centerY = 300;
              const angleRad = (goal.angle * Math.PI) / 180;
              const x = centerX + radius * Math.sin(angleRad);
              const y = centerY - radius * Math.cos(angleRad);

              return (
                <div
                  key={goal.label}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 health-category-icon group cursor-pointer"
                  style={{
                    left: `${(x / 600) * 100}%`,
                    top: `${(y / 600) * 100}%`,
                  }}
                >
                  {/* Connection Line to Center */}
                  <svg
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      width: `${radius + 50}px`,
                      height: `${radius + 50}px`,
                      left: `${-radius/2 - 25}px`,
                      top: `${-radius/2 - 25}px`,
                    }}
                  >
                    <line
                      x1={radius/2 + 25}
                      y1={radius/2 + 25}
                      x2={radius/2 + 25 - (radius * Math.sin(angleRad)) / 2}
                      y2={radius/2 + 25 + (radius * Math.cos(angleRad)) / 2}
                      stroke={goal.color}
                      strokeWidth="2"
                      className="opacity-40 group-hover:opacity-80 transition-opacity"
                    />
                  </svg>

                  {/* Goal Icon and Label */}
                  <div className="relative z-20">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:shadow-xl transition-all duration-300 border-4 group-hover:scale-110"
                         style={{ borderColor: goal.color }}>
                      <goal.icon className="w-10 h-10" style={{ color: goal.color }} />
                    </div>
                    <div className="text-center max-w-[120px]">
                      <p className="text-sm font-semibold text-gray-800 leading-tight group-hover:text-accent-green transition-colors">
                        {goal.label}
                      </p>
                    </div>
                  </div>

                  {/* Hover Card with Details */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 w-64 bg-white rounded-lg shadow-xl border p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 z-30 pointer-events-none">
                    <h4 className="font-bold text-gray-900 mb-2">{goal.label}</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      {goal.label === "Beauty & Skin Intelligence" && "Optimize skin, hair & appearance — beauty intelligence powered by your biomarkers & DNA."}
                      {goal.label === "Performance & Energy Optimization" && "Athletic performance, cognitive function & daily energy."}
                      {goal.label === "Body Composition & Fitness" && "Muscle building, fat loss, metabolic optimization."}
                      {goal.label === "Longevity & Aging Reversal" && "Extend healthspan, prevent aging, optimize longevity markers."}
                      {goal.label === "Sleep & Recovery Intelligence" && "Sleep optimization, stress management, recovery protocols."}
                    </p>
                    <Button size="sm" className="w-full" style={{ backgroundColor: goal.color }}>
                      Learn More
                    </Button>
                  </div>
                </div>
              );
            })}

            {/* Connecting Lines Between Goals */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 600 600">
              {[0, 1, 2, 3, 4].map((index) => {
                const currentAngle = index * 72;
                const nextAngle = ((index + 1) % 5) * 72;

                const radius = 200;
                const centerX = 300;
                const centerY = 300;

                const x1 = centerX + radius * Math.sin((currentAngle * Math.PI) / 180);
                const y1 = centerY - radius * Math.cos((currentAngle * Math.PI) / 180);
                const x2 = centerX + radius * Math.sin((nextAngle * Math.PI) / 180);
                const y2 = centerY - radius * Math.cos((nextAngle * Math.PI) / 180);

                return (
                  <line
                    key={index}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#d1d5db"
                    strokeWidth="2"
                    strokeDasharray="8,4"
                    className="opacity-50"
                  />
                );
              })}
            </svg>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-600 mb-6">
              Not sure which goal fits you best? Take our assessment to find your optimal health intelligence path.
            </p>
            <Button size="lg" className="bg-accent-green hover:bg-accent-green/90">
              Take Health Assessment
            </Button>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">How InsideTracker works</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Book your first test",
                description: "Get your blood drawn at a lab or inside your own home. Your results will appear in your dashboard within a few days.",
                image: "🩸"
              },
              {
                step: "2",
                title: "Set up your Action Plan",
                description: "We'll recommend the best foods, supplements, and health habits for your body. Use these to build your customized plan.",
                image: "📋"
              },
              {
                step: "3",
                title: "Build your health",
                description: "Follow your plan to build lasting health you can feel. The app makes it easy with daily insights and health tools.",
                image: "💪"
              },
              {
                step: "4",
                title: "Track your progress",
                description: "Re-test periodically to lock in long-term success. Just choose the blood test that aligns with your current health goals.",
                image: "📈"
              }
            ].map((step) => (
              <Card key={step.step} className="text-center p-6 border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-0">
                  <div className="text-6xl mb-4">{step.image}</div>
                  <div className="text-2xl font-bold step-number mb-2">Step {step.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">Take the tour</Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {[
              {
                title: "In-depth testing",
                description: "Thorough is an understatement. We'll check up to 10 Healthspan Categories and 20,000 genetic markers, and we'll crunch your results alongside your fitness tracker and lifestyle data.",
                image: "🔬",
                reverse: false
              },
              {
                title: "Personalized recommendations",
                description: "Most health advice is generic. Not ours. At InsideTracker, we offer custom strategies for hitting your goals. Your Action Plan is entirely unique to you.",
                image: "🎯",
                reverse: true
              },
              {
                title: "Proven results",
                description: "Our platform is supported by peer-reviewed research. Whether you're trying to sleep better, strengthen your heart, or live past 100, we'll show you the way.",
                image: "📊",
                reverse: false
              }
            ].map((feature) => (
              <div key={feature.title} className={`grid lg:grid-cols-2 gap-12 items-center ${feature.reverse ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={feature.reverse ? 'lg:col-start-2' : ''}>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">{feature.title}</h3>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">{feature.description}</p>
                  <Button className="bg-accent-green hover:bg-accent-green/90">Shop now</Button>
                </div>
                <div className={`text-8xl text-center ${feature.reverse ? 'lg:col-start-1' : ''}`}>
                  {feature.image}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
