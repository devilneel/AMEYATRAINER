import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Flame, Zap, Award, Target, Coffee, Check, Activity, Dumbbell, ShieldAlert, BadgeInfo
} from "lucide-react";

interface TimelinePhase {
  id: number;
  weeks: string;
  title: string;
  subtitle: string;
  estLoss: string;
  focus: string;
  bodyResponse: string;
  keyHabits: string[];
  icon: React.ElementType;
  color: {
    bg: string;
    border: string;
    text: string;
    lightText: string;
    accent: string;
    shadow: string;
    bulletBg: string;
  };
}

const PHASES: TimelinePhase[] = [
  {
    id: 1,
    weeks: "Weeks 1 - 4",
    title: "Metabolic Reset & Ignition",
    subtitle: "Reactivating dormant fat-burning enzymes & curing digestive sluggishness.",
    estLoss: "2 - 3  kg",
    focus: "Gut Health & Circadian Alignment",
    bodyResponse: "Surge in daily energy, zero afternoon slumps, and bloating completely disappears.",
    keyHabits: [
      "Fixing water intake timings (the foundation of gut fire)",
      "Aligning breakfast within 60 mins of waking up",
      "Replacing restrictive calorie-cutting with dense homecooked meals"
    ],
    icon: Flame,
    color: {
      bg: "bg-orange-50/45 hover:bg-orange-50/70",
      border: "border-orange-100",
      text: "text-orange-600",
      lightText: "text-orange-500",
      accent: "bg-orange-500",
      shadow: "shadow-orange-500/5",
      bulletBg: "bg-orange-100/60 text-orange-700"
    }
  },
  {
    id: 2,
    weeks: "Weeks 5 - 8",
    title: "Transformation Acceleration",
    subtitle: "Your body transitions to tapping into stubborn white adipose tissue.",
    estLoss: "4 - 6  kg",
    focus: "Inch Loss & Hormonal Harmony",
    bodyResponse: "Noticeable contour differences in waist, face & neck. Clothes fit 1-2 sizes looser.",
    keyHabits: [
      "Optimizing protein absorption with custom regional foods",
      "Starch rotation (strategic carbs for thyroid & energy comfort)",
      "Establishing direct sleep-wake synchronization"
    ],
    icon: Zap,
    color: {
      bg: "bg-sky-50/45 hover:bg-sky-50/70",
      border: "border-sky-100",
      text: "text-sky-600",
      lightText: "text-sky-500",
      accent: "bg-sky-500",
      shadow: "shadow-sky-500/5",
      bulletBg: "bg-sky-100/60 text-sky-700"
    }
  },
  {
    id: 3,
    weeks: "Weeks 9 - 12",
    title: "Metabolic Autopilot",
    subtitle: "Consolidating your results into permanent habits so the weight never rebounds.",
    estLoss: "8 - 12+ kg",
    focus: "Reversal & Sustainable Preservation",
    bodyResponse: "Optimized blood markers (Thyroid, HbA1c, Liver enzymes), robust metabolic defense.",
    keyHabits: [
      "Mastering eating-out formulas & cheat occasion management",
      "Creating intuitive food ratios that suit your daily schedule",
      "Eliminating toxic emotional/stress-eating associations permanently"
    ],
    icon: Award,
    color: {
      bg: "bg-emerald-50/45 hover:bg-emerald-50/70",
      border: "border-emerald-100",
      text: "text-brand-green-600",
      lightText: "text-brand-green-500",
      accent: "bg-brand-green-600",
      shadow: "shadow-emerald-500/5",
      bulletBg: "bg-emerald-100/60 text-brand-green-700"
    }
  }
];

export default function ProgressTimeline() {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section id="progress-timeline" className="w-full bg-slate-50/30 py-8 sm:py-12 border-y border-slate-100 overflow-hidden select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Decorative elements */}
        <div className="absolute top-1/4 -right-12 w-64 h-64 rounded-full bg-emerald-50/40 blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-1/4 -left-12 w-64 h-64 rounded-full bg-orange-50/40 blur-3xl pointer-events-none -z-10" />

        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-green-50 border border-brand-green-100 text-brand-green-700 text-[10px] sm:text-xs font-black uppercase tracking-widest rounded-full">
            <Target className="w-3.5 h-3.5" />
            Clear Expectations
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            The 12-Week <span className="text-brand-green-600 font-extrabold">Transformation Blueprint</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
            Extreme diets fail because they force your body into defensive starvation mode. Here is how our natural, home-cooked formula optimizes your biochemistry step-by-step.
          </p>
        </div>

        {/* 1. INTERACTIVE MAPPING CONTROLS (DESKTOP TABS / TIMELINE BAR) */}
        <div className="hidden md:flex justify-between items-center relative max-w-4xl mx-auto mb-8 select-none">
          {/* Connector Track */}
          <div className="absolute left-[8%] right-[8%] top-[24px] h-[3px] bg-slate-200/80 -z-10 rounded-full" />
          
          {/* Active Progress Filler Line */}
          <div 
            className="absolute left-[8%] top-[24px] h-[3px] bg-gradient-to-r from-orange-400 via-sky-400 to-brand-green-500 -z-10 rounded-full transition-all duration-500"
            style={{ width: `${activeTab * 42}%` }}
          />

          {PHASES.map((phase, idx) => {
            const Icon = phase.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={phase.id}
                onClick={() => setActiveTab(idx)}
                className="flex flex-col items-center gap-2.5 focus:outline-none group relative shrink-0"
                style={{ width: "24%" }}
              >
                {/* Node Sphere */}
                <div 
                  className={`w-12 h-12 rounded-full border-3 flex items-center justify-center transition-all duration-300 relative ${
                    isActive 
                      ? `${phase.color.border} ${phase.color.accent} text-white shadow-lg` 
                      : "border-slate-200 bg-white text-slate-400 group-hover:border-slate-300 group-hover:text-slate-600"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  
                  {/* Glowing core indicator */}
                  {isActive && (
                    <span className="absolute inset-0 rounded-full animate-ping bg-current opacity-20 pointer-events-none" />
                  )}
                </div>

                {/* Week Label */}
                <span className={`text-xs font-black uppercase tracking-wider transition-colors duration-200 ${
                  isActive ? phase.color.text : "text-slate-400 group-hover:text-slate-600"
                }`}>
                  {phase.weeks}
                </span>

                {/* Small indicator label */}
                <span className={`text-[10px] font-bold tracking-tight text-slate-505 transition-opacity duration-200 max-w-[120px] text-center truncate ${
                  isActive ? "opacity-100 text-slate-700" : "opacity-0 group-hover:opacity-60 text-slate-400"
                }`}>
                  {phase.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2. TAB DETAILS CONTAINER (DESKTOP MODE WITH SMOOTH ANIMATION) */}
        <div className="hidden md:block max-w-4xl mx-auto min-h-[350px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className={`p-8 bg-white border border-slate-150 rounded-3xl shadow-sm grid grid-cols-12 gap-8 items-stretch hover:shadow-md transition-all`}
            >
              
              {/* Highlight metrics on Left */}
              <div className="col-span-5 flex flex-col justify-between border-r border-slate-100 pr-6">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className={`text-xs font-black uppercase tracking-wider ${PHASES[activeTab].color.text}`}>
                      {PHASES[activeTab].weeks}
                    </span>
                    <h3 className="font-display text-2xl font-black text-slate-900 leading-tight">
                      {PHASES[activeTab].title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">
                    {PHASES[activeTab].subtitle}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-50 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${PHASES[activeTab].color.bulletBg} shrink-0`}>
                      <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-wider text-slate-450 leading-none">Est. Fat Loss</div>
                      <div className="text-xl font-black text-slate-850 mt-1 leading-none">{PHASES[activeTab].estLoss}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-violet-50 text-violet-600 shrink-0">
                      <Coffee className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-wider text-slate-450 leading-none">Primary Focus</div>
                      <div className="text-sm font-bold text-slate-800 mt-1 leading-none">{PHASES[activeTab].focus}</div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Dynamic details & habits list on Right */}
              <div className="col-span-7 flex flex-col justify-between pl-2">
                <div className="space-y-5">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-[10px] font-black uppercase tracking-wider text-slate-450 mb-1">Body Response & Biomarkers</div>
                    <p className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
                      "{PHASES[activeTab].bodyResponse}"
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="text-[10px] font-black uppercase tracking-wider text-slate-450">What we install in your routine</div>
                    <ul className="space-y-2.5">
                      {PHASES[activeTab].keyHabits.map((habit, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-xs">
                          <span className={`w-5 h-5 rounded-full ${PHASES[activeTab].color.bulletBg} flex items-center justify-center shrink-0 mt-0.5`}>
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-slate-600 font-semibold leading-relaxed mt-0.5">
                            {habit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="text-[10px] font-bold text-slate-400 mt-6 flex items-center gap-1.5 justify-end">
                  <BadgeInfo className="w-3.5 h-3.5" />
                  Results vary depending on compliance, metabolic rate & parameters.
                </div>

              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3. RESPONSIVE MOBILE ACCORDION (SLIDEABLE CAROUSEL WITH 20% OF SECOND CARD VISIBLE) */}
        <div className="block md:hidden overflow-x-auto flex snap-x snap-mandatory scrollbar-none gap-4 px-4 pb-4 -mx-4">
          {PHASES.map((phase) => {
            const Icon = phase.icon;
            return (
              <div 
                key={phase.id}
                className={`p-6 bg-white border ${phase.color.border} rounded-3xl shadow-md space-y-5 flex-none w-[78%] snap-start`}
              >
                
                {/* Header Row */}
                <div className="flex gap-4 items-center">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white shrink-0 ${phase.color.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${phase.color.text}`}>
                      {phase.weeks}
                    </span>
                    <h3 className="font-display text-lg font-black text-slate-900 leading-tight">
                      {phase.title}
                    </h3>
                  </div>
                </div>

                {/* Highlight metrics */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                  <div className="p-3 bg-slate-50/50 rounded-xl">
                    <div className="text-[9px] font-black uppercase tracking-wider text-slate-400">Est. Fat Loss</div>
                    <div className="text-sm font-black text-slate-800 tracking-tight mt-0.5">{phase.estLoss}</div>
                  </div>
                  <div className="p-3 bg-slate-50/50 rounded-xl">
                    <div className="text-[9px] font-black uppercase tracking-wider text-slate-400">Primary Focus</div>
                    <div className="text-[10px] font-bold text-slate-800 leading-snug truncate mt-0.5">{phase.focus}</div>
                  </div>
                </div>

                <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                  {phase.subtitle}
                </p>

                {/* Body Response Quote Banner */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs font-bold text-slate-800">
                  "{phase.bodyResponse}"
                </div>

                {/* Key Installation Habits */}
                <div className="space-y-2.5">
                  <div className="text-[9px] font-black uppercase tracking-wider text-slate-400">Routine Upgrades</div>
                  <ul className="space-y-2">
                    {phase.keyHabits.map((habit, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5 text-[11px] sm:text-xs">
                        <span className={`w-4 h-4 rounded-full ${phase.color.bulletBg} flex items-center justify-center shrink-0 mt-0.5`}>
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span className="text-slate-600 font-semibold leading-normal">
                          {habit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            );
          })}
        </div>

        {/* CTA section under timeline */}
        <div className="mt-12 text-center">
          <p className="text-xs italic text-slate-450 font-semibold mb-3">
            Want your personalized timeline? Start the metabolic diagnostic below.
          </p>
          <a
            href="#assessment-section"
            className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-brand-green-700 hover:text-brand-green-800 transition-colors"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("assessment-section")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>Take the 2-Min Metabolic Assessment</span>
            <Activity className="w-4 h-4 animate-pulse" />
          </a>
        </div>

      </div>
    </section>
  );
}
