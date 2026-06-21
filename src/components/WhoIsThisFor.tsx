import React from "react";
import { motion } from "motion/react";
import { User, Sparkles, AlertCircle, Heart, Star, Compass, RefreshCw } from "lucide-react";

// Import the webp images
// @ts-ignore
import imgProfessional from "./5bf58ef0-ec08-42f5-a192-d330d7a64c64.webp";
// @ts-ignore
import imgHormones from "./26e20551-eb38-4075-b159-0a92458e6f61.webp";
// @ts-ignore
import imgMothers from "./411130aa-e658-4083-8225-66e5b23a07f8.webp";
// @ts-ignore
import imgDesiFood from "./68b89b52-6b42-403c-8936-a1994e57d702.webp";
// @ts-ignore
import imgYoYoDiets from "./041a068b-7fb0-48cf-888c-88289dcc631b.webp";
// @ts-ignore
import imgActiveAdults from "./f83f052a-483d-45eb-bbe4-eab0d571016c.webp";

interface TargetCategory {
  title: string;
  image: string;
  badge: string;
  badgeColor: string;
  icon: React.ReactNode;
  painPoints: string[];
  results: string;
}

export default function WhoIsThisFor() {
  const categories: TargetCategory[] = [
    {
      title: "Busy Corporate Professionals",
      image: imgProfessional,
      badge: "No Time for Gym",
      badgeColor: "bg-amber-50 text-amber-600 border-amber-100",
      icon: <User className="w-4 h-4 text-amber-600" />,
      painPoints: [
        "12+ hour desk jobs with back-to-back meetings",
        "Eats outside frequently or struggles to prep exotic salads",
        "High stress and poor energy by late evening"
      ],
      results: "15-minute quick home meals and zero required weightlifting coordinates."
    },
    {
      title: "PCOS, Thyroid & Metabolic Issues",
      image: imgHormones,
      badge: "Clinical Standard Focus",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-100",
      icon: <Heart className="w-4 h-4 text-emerald-600" />,
      painPoints: [
        "Struggling with stubborn hormonal weight gain",
        "Experiencing chronic fatigue, thyroid block, or PCOS cycles",
        "Tried conventional methods with zero long-term shifts"
      ],
      results: "Low-GI meal adjustments to optimize insulin and metabolic rate naturally."
    },
    {
      title: "Mothers Seeking Recovery",
      image: imgMothers,
      badge: "Safe postpartum recovery",
      badgeColor: "bg-rose-50 text-rose-600 border-rose-100",
      icon: <Sparkles className="w-4 h-4 text-rose-550" />,
      painPoints: [
        "Experiencing postpartum weight peaks & muscle separation",
        "Low core stamina and lack of quality sleep",
        "Need clean, safe nursing-friendly meal plans"
      ],
      results: "Holistic, step-by-step routines to restore physical health and vitality."
    },
    {
      title: "Desi Food Lovers",
      image: imgDesiFood,
      badge: "No extreme swapping required",
      badgeColor: "bg-orange-50 text-orange-600 border-orange-100",
      icon: <Compass className="w-4 h-4 text-orange-500" />,
      painPoints: [
        "Love simple traditional Roti, Rice, Dal, and homemade Paneer",
        "Hate tasteless Western recipe checklists or raw salads",
        "Refuse to cut carbs or starve to shed inches"
      ],
      results: "Enjoy homemade kitchen recipes adapted scientifically to fat oxidation."
    },
    {
      title: "Chronic Yo-Yo Dieters",
      image: imgYoYoDiets,
      badge: "Permanent Habit Building",
      badgeColor: "bg-sky-50 text-sky-600 border-sky-100",
      icon: <RefreshCw className="w-4 h-4 text-sky-550" />,
      painPoints: [
        "Regained lost weight immediately after stopping keto / fasting",
        "Slowed down thyroid activity through severe caloric drops",
        "Tired of chasing false quick-fixes and fat oxidation teas"
      ],
      results: "94% target retention through continuous habit correction."
    },
    {
      title: "Active Adults & Longevity Seekers",
      image: imgActiveAdults,
      badge: "Optimal Gut & Energy Levels",
      badgeColor: "bg-violet-50 text-violet-600 border-violet-100",
      icon: <Star className="w-4 h-4 text-violet-550" />,
      painPoints: [
        "Frequent bloating, poor digestion, or morning fatigue",
        "Want sound sleep and better hormonal balance",
        "Want to age gracefully with peak mobility & lean mass"
      ],
      results: "Metabolic hydration formulas and gut-rejuvenating nutrition plans."
    }
  ];

  return (
    <section id="who-is-this-for" className="w-full bg-slate-50/40 py-8 sm:py-12 border-y border-slate-100 overflow-visible relative select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-orange-50 text-orange-600 text-[10px] font-black rounded-full uppercase tracking-wider border border-orange-200/50">
            <Sparkles className="w-3 h-3 text-orange-500 animate-pulse" />
            Is this system right for you?
          </span>
          <h2 className="font-display text-xl xs:text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
            Who is <span className="text-orange-500">This Program Built For?</span>
          </h2>
          <p className="text-slate-500 font-semibold text-xs leading-relaxed max-w-lg mx-auto">
            We adapt our coaching systems to adapt directly to your health credentials, routine, and dietary favorites.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl mx-auto">
          {categories.map((cat, idx) => {
            const mobileTopOffset = 80 + idx * 20;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                style={{
                  top: `${mobileTopOffset}px`,
                  zIndex: 10 + idx,
                }}
                className="group bg-white rounded-2xl border border-slate-150/80 shadow-[0_6px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(249,115,22,0.06)] hover:border-orange-200/40 transition-all duration-305 overflow-hidden flex flex-col h-full sticky md:static"
              >
              {/* Image Frame with Aspect Ratio 16:9 */}
              <div className="relative w-full aspect-[16/9] bg-slate-100 overflow-hidden shrink-0">
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading={idx < 3 ? "eager" : "lazy"}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Float Badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-black rounded-full uppercase tracking-wider border shadow-sm ${cat.badgeColor}`}>
                    {cat.icon}
                    {cat.badge}
                  </span>
                </div>
                
                {/* Subtle dark gradient overlay and heading title directly overlayed on bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-end p-3.5">
                  <h3 className="text-white text-sm sm:text-base font-black tracking-tight leading-tight">
                    {cat.title}
                  </h3>
                </div>
              </div>

              {/* Card Details Body (White clean area below) */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                
                {/* Pain Points */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <AlertCircle className="w-3 h-3 shrink-0 text-slate-400" />
                    <span className="text-[9px] font-black tracking-widest uppercase">The Struggle</span>
                  </div>
                  <ul className="space-y-1">
                    {cat.painPoints.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-slate-400/80 mt-1.5 shrink-0" />
                        <span className="text-xs text-slate-600 font-medium leading-relaxed">
                          {pt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solution Outcome */}
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-100/70">
                  <div className="flex items-center gap-1.5 text-emerald-600 mb-0.5">
                    <Heart className="w-3 h-3 text-emerald-500 fill-emerald-100" />
                    <span className="text-[9px] font-black tracking-widest uppercase">The Ameya Route</span>
                  </div>
                  <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                    {cat.results}
                  </p>
                </div>

              </div>
            </motion.div>
          );
        })}
      </div>

      </div>
    </section>
  );
}
