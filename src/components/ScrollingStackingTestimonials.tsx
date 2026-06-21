import React from "react";
import { motion } from "motion/react";
import { 
  Star, 
  Quote, 
  Sparkles, 
  Heart, 
  ClipboardList, 
  UtensilsCrossed, 
  Users, 
  HeartHandshake,
  CheckCircle,
  HelpCircle
} from "lucide-react";

interface BenefitCard {
  id: number;
  name: string;
  role: string;
  location: string;
  metric: string;
  metricLabel: string;
  quote: string;
  story: string;
  tags: string[];
  iconName: "customized" | "recipes" | "everyone" | "support";
}

const benefitsData: BenefitCard[] = [
  {
    id: 1,
    name: "Customized Plans",
    role: "Lifestyle Calibration",
    location: "Personalized Care",
    metric: "100%",
    metricLabel: "Tailored to Your Life",
    quote: "The plans are customized according to your lifestyle, food preferences, training schedule, body composition goals, medical conditions & activity levels",
    story: "No generic PDF templates or starvation diets. We build a sustainable healthy blueprint that dynamically shifts based on your active working hours, unique grocery habits, stress metrics, and physical capabilities.",
    tags: ["Personalized Habits", "Medical Conditioning", "Zero Starvation"],
    iconName: "customized"
  },
  {
    id: 2,
    name: "Appetizing Recipes",
    role: "Gourmet Nutrition",
    location: "Culinary Delight",
    metric: "500+",
    metricLabel: "Wholesome Food Swaps",
    quote: "Enjoy a diverse set of recipes planned to suit your lifestyle, whether it's sweet tooth cravings or spicy foods we got you covered!",
    story: "Losing weight doesn't have to mean eating boring salad bowls or tasteless liquid meals. Fitelo swaps refined ingredients for clean local food alternatives so you can continue enjoying delicious local Indian cuisine.",
    tags: ["Sweet Cravings Swaps", "Rich Local Spices", "15-Min Quick Prep"],
    iconName: "recipes"
  },
  {
    id: 3,
    name: "A Plan for Everyone",
    role: "Inclusive Coaching",
    location: "Global Support",
    metric: "ALL",
    metricLabel: "Lifestyles Supported",
    quote: "We support all healthy lifestyles - balanced nutrition plans, ketogenic nutrition plans, vegan nutrition plans, gluten free plans and more with the main goal being sustainability and health!",
    story: "Whether you're handling gluten sensitivities, managing high-stress executive workloads, strictly vegetarian, or running on busy travel itineraries, we align your preferences with solid clinical guidance.",
    tags: ["Balanced Nutrition", "Vegan & Gluten-Free", "Sustainability Focus"],
    iconName: "everyone"
  },
  {
    id: 4,
    name: "Strong Support System",
    role: "Total Accountability",
    location: "Dedicated Guidance",
    metric: "24/7",
    metricLabel: "Coach & dietitian companion",
    quote: "We provide a strong support system with regular follow ups, weekly scheduled calls, eating out food guidance, exercise guidance, supplementation consultation and more! Training Plans",
    story: "You are never left to navigate your metabolic recovery alone. Our certified endocrinology dietitians offer proactive check-ins, custom physical training guides, and active help even during client dinners.",
    tags: ["Weekly Call Focus", "Eating Out Assistance", "Exercise Guidance"],
    iconName: "support"
  }
];

function getCardIcon(iconName: string) {
  switch (iconName) {
    case "customized":
      return <ClipboardList className="w-12 h-12 text-white" />;
    case "recipes":
      return <UtensilsCrossed className="w-12 h-12 text-white" />;
    case "everyone":
      return <Users className="w-12 h-12 text-white" />;
    case "support":
      return <HeartHandshake className="w-12 h-12 text-white" />;
    default:
      return <ClipboardList className="w-12 h-12 text-white" />;
  }
}

export default function ScrollingStackingTestimonials() {
  return (
    <section id="reasons-to-count-on-us" className="w-full bg-white py-20 overflow-visible relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-orange-50 text-orange-600 text-xs font-black rounded-full uppercase tracking-wider border border-orange-200/50">
            <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
            Empowering Your Wellness Journey
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Reasons to <span className="text-orange-500">count on us</span>
          </h2>
          <p className="text-slate-500 font-semibold text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
            Discover why 2 lakh+ individuals trust Fitelo to repair metabolic sluggishness, control PCOS, and restore vitality without extreme compromises.
          </p>
        </div>

        {/* Scroll-Stacking Cards Container */}
        <div className="relative space-y-16 pb-20">
          {benefitsData.map((t, idx) => {
            const zIndex = 10 + idx * 10;
            const topOffset = 100 + idx * 30; // Beautiful cascade stacking style as desired
            return (
              <div 
                key={t.id} 
                className="sticky w-full"
                style={{ top: `${topOffset}px`, zIndex }}
              >
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="w-full bg-white rounded-3xl sm:rounded-[32px] border border-orange-100/80 shadow-[0_20px_50px_rgba(249,115,22,0.06)] overflow-hidden hover:shadow-[0_25px_60px_rgba(249,115,22,0.1)] transition-all duration-300 grid grid-cols-1 md:grid-cols-12"
                >
                  
                  {/* Left Column (Highlight Metro metrics & Icon) */}
                  <div className="md:col-span-4 bg-gradient-to-br from-orange-500 to-amber-500 p-6 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden min-h-[220px] md:min-h-auto">
                    {/* Abstract vector shape mask */}
                    <div className="absolute inset-0 bg-[radial-gradient(#ffffff_0.8px,transparent_0.8px)] [background-size:16px_16px] opacity-10" />
                    
                    {/* Category Action/Pill */}
                    <div className="relative z-10 self-start bg-white/20 backdrop-blur-md border border-white/30 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5" />
                      CORE GUARANTEE
                    </div>

                    {/* Left Center Icon & Metric Display */}
                    <div className="relative z-10 my-4 flex items-center gap-4">
                      <div className="p-3 bg-white/10 rounded-2xl border border-white/25 shadow-inner">
                        {getCardIcon(t.iconName)}
                      </div>
                      <div>
                        <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tight">{t.metric}</h3>
                        <p className="text-orange-100 font-bold text-[11px] uppercase tracking-wider">{t.metricLabel}</p>
                      </div>
                    </div>

                    {/* Quick brand footer badge */}
                    <div className="relative z-10 flex items-center gap-2 bg-black/10 backdrop-blur-sm p-3 rounded-2xl border border-white/10 mt-auto self-stretch">
                      <div className="w-8 h-8 rounded-lg bg-white text-orange-600 flex items-center justify-center font-bold text-sm shadow-sm font-display">
                        F
                      </div>
                      <div>
                        <h4 className="font-bold text-xs">{t.name}</h4>
                        <p className="text-[10px] text-orange-100 font-medium">{t.role}</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column (Detailed narrative, quote & tags) */}
                  <div className="md:col-span-8 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6">
                    {/* Header elements */}
                    <div className="flex justify-between items-start">
                      <Quote className="w-8 h-8 text-orange-200 fill-current opacity-70" />
                      <div className="flex gap-1 text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>

                    {/* The content requested in image 2 */}
                    <div className="space-y-4">
                      <h3 className="font-display font-black text-slate-900 text-lg sm:text-xl leading-snug">
                        "{t.quote}"
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
                        {t.story}
                      </p>
                    </div>

                    {/* Bottom row: tag tokens and info */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                      <div className="flex flex-wrap gap-2">
                        {t.tags.map((tag, i) => (
                          <span 
                            key={i} 
                            className="text-[10px] font-bold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-100"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-[10px] sm:text-xs font-mono font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg">
                        📍 {t.location}
                      </span>
                    </div>

                  </div>

                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Bottom Call-out text in stacking cards footer */}
        <div className="text-center pt-8">
          <p className="text-xs sm:text-sm font-semibold text-slate-500 inline-flex items-center gap-1.5 bg-slate-50 py-2 px-4 rounded-full border border-slate-100 shadow-sm">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
            Over 2 Lakh+ natural health transformations across food preferences.
          </p>
        </div>

      </div>
    </section>
  );
}
