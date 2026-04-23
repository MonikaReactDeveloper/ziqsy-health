"use client";

import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/footer";
import Navigation from "@/components/navigation";

export default function ArticleDetail() {
  const [, setLocation] = useLocation();

  return (<>
  <Navigation/>
    <section className="bg-white py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => setLocation("/article")}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition mb-6"
        >
          <ArrowLeft size={16} />
          Back to Articles
        </button>

        {/* Top Meta Row */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-500">
            Personalization
          </span>

          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500">Dec 15, 2024</span>

            <div className="flex items-center gap-2">
              <img
                src="/avatar.jpg"
                alt="author"
                className="w-7 h-7 rounded-full object-cover"
              />
              <span className="text-xs text-gray-700 font-medium">
                Amelie Smiley
              </span>
            </div>
          </div>
        </div>

        {/* Article Title */}
        <h1 className="text-3xl md:text-4xl text-black leading-tight mb-6">
          Why Your Health Plan Should <br />
          Adapt to Your Schedule
        </h1>

        {/* Image */}
        <div className="w-full rounded-2xl overflow-hidden mb-4">
          <img
            src="/articledetail.jpg"
            alt="article"
            className="w-full h-[220px] md:h-[320px] object-cover"
          />
        </div>

        {/* Image Caption */}
        <p className="text-xs text-gray-500 mb-10">
          Revolutionary approach to personalized health using predictive modeling
          to eliminate trial-and-error.
        </p>

        {/* Article Content */}
        <div className="space-y-8">

          {/* Section 1 */}
          <div>
            <h2 className="text-lg font-semibold text-black mb-2">
              Why Your Health Plan Should Adapt to Your Schedule
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              Most health programs treat everyone the same. Wake up at 6 AM,
              meditate for 30 minutes, meal prep on Sunday, cook healthy meals,
              and walk 10,000 steps every day. But when deadlines change and
              your routine shifts, it becomes impossible to keep up.
              <br />
              <br />
              Traditional health tracking lacks flexibility. But with predictive
              health modeling, a plan adapts to your life, not the other way
              around.
            </p>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="text-lg text-black mb-2">
              The Dynamic Approach
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              Your health plan should be flexible. You can still follow a
              consistent wellness structure, but your plan must respond to
              changes in energy levels, stress, and lifestyle patterns.
              <br />
              <br />
              Predictive modeling helps balance your nutrition, hydration,
              recovery, and movement even during unpredictable weeks.
            </p>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="text-lg  text-black mb-2">
              Key Principles
            </h2>


            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
              <li>
                <span className="font-semibold text-black">
                    Calendar Integration:
                </span>{" "}
            Your health plan knows when you have a busy week and automatically adjusts recommendations.
              </li>

              <li>
                <span className="font-semibold text-black">
                  Micro Habits:
                </span>{" "}
         Instead of hour-long workouts, we suggest 5-minute movement breaks between meetings.
              </li>

              <li>
                <span className="font-semibold text-black">
                  Context-Aware Nutrition:
                </span>{" "}
                Running between appointments? Get healthy grab-and-go options instead of elaborate meal prep.
              </li>

              <li>
                <span className="font-semibold text-black">
                  Recovery Optimization:
                </span>{" "}
                 Big presentation tomorrow? Your plan prioritizes sleep quality over that optional evening workout.
              </li>
            </ul>
          </div>

          {/* Section 4 */}
          <div>
            <h2 className="text-lg text-black mb-2">
              Real Results from Real People
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">
       Sarah, a marketing executive, lost 15 pounds not by following a rigid diet, but by having a plan that adapted to her chaotic schedule. During busy weeks, she got simpler meal suggestions. During lighter periods, more comprehensive wellness routines.

<br/>The result? Sustainable habits that stuck through promotions, relocation, and life changes.
           
            </p>
          </div>

          {/* Section 5 */}
          <div>
            <h2 className="text-lg  text-black mb-2">
              The Science Behind Adaptation
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">
        Research shows that rigid health plans have a 90% failure rate within 6 months. Adaptive plans? They maintain 70% adherence over the same period.


              <br />
              <br />
             Your brain craves consistency, but your life demands flexibility. The key is having a system intelligent enough to provide both.
            </p>
          </div>
 <div>
            <h2 className="text-lg  text-black mb-2">
              Making It Work For You
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">
      Stop fighting your schedule. Start working with it. Your health journey should be as extraordinary as you are - and that means being flexible enough to handle whatever life throws your way.


            </p>
          </div>
        </div>
      </div>
    </section>
 <Footer/></> );
}