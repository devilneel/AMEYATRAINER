import React from "react";
import { Sparkles, ArrowRight, HeartPulse } from "lucide-react";
// @ts-ignore
import formulaImage from "./84d0ad7b-71eb-4b85-b64f-1f3f24e6957b.png";

export default function DesiWeightLossFormula() {
  return (
    <section id="desi-way-formula" className="w-full bg-white py-8 sm:py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-orange-50 text-orange-600 text-[11px] font-black rounded-full uppercase tracking-wider border border-orange-200/45">
            Let's change that
          </span>
          <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            Lose Weight the Desi Way - <span className="text-orange-500">No Gym. No Gimmicks.</span>
          </h2>
          <p className="text-orange-600 hover:text-orange-700 transition font-extrabold text-sm sm:text-base tracking-wide uppercase mt-1">
            Fitelo's 3-Step Formula: Eat Desi. Move Easy. Lose Fat
          </p>
        </div>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center max-w-6xl mx-auto">
          
          {/* Left Column: Image Asset */}
          <div className="lg:col-span-12 lg:hidden select-none">
            <img
              src={formulaImage}
              alt="Fitelo Desi Weight Loss 3-Step Formula illustration"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain max-h-[360px] mx-auto"
            />
          </div>
          <div className="hidden lg:flex lg:col-span-5 justify-center order-2 lg:order-1 select-none">
            <img
              src={formulaImage}
              alt="Fitelo Desi Weight Loss 3-Step Formula illustration"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Right Column: 3-Step Custom Timeline/Content */}
          <div className="lg:col-span-7 space-y-8 order-1 lg:order-2">
            
            <div className="space-y-4">
              <p className="text-slate-700 font-extrabold text-sm sm:text-base leading-relaxed">
                Fitelo weight loss plans follow a simple 3-step method that fits into your everyday life.
              </p>
              
              <p className="text-slate-500 font-semibold text-xs sm:text-sm leading-relaxed">
                No crash diets. No 5 AM workouts. Just simple Indian meals, simple walks, and step tracking, and expert support that fits your life.
              </p>
            </div>

            {/* Vertically Aligned timeline list using the orange line highlight from mockup */}
            <div className="relative pl-6 sm:pl-8 border-l-2 border-orange-500/80 space-y-8 py-2">
              
              {/* Step 1 */}
              <div className="relative group">
                {/* Custom dot on the line */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-orange-500 border-4 border-slate-50 ring-4 ring-orange-100/60 transition-transform group-hover:scale-110" />
                
                <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                  <span className="text-orange-500">1. Meals</span> – No starving
                </h3>
                <p className="mt-2 text-slate-500 font-semibold text-xs sm:text-sm leading-relaxed">
                  No boring boiled food. Balanced Indian diets, and yes, you can still enjoy Maggi, chole Bhature, and your favorite cheat meals.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative group">
                {/* Custom dot on the line */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-orange-500 border-4 border-slate-50 ring-4 ring-orange-100/60 transition-transform group-hover:scale-110" />
                
                <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                  <span className="text-orange-500">2. Mindset + Tracking</span> – Stay consistent
                </h3>
                <p className="mt-2 text-slate-500 font-semibold text-xs sm:text-sm leading-relaxed">
                  Stay consistent with expert coaching and smart tracking via the Fitelo app.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative group">
                {/* Custom dot on the line */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-orange-500 border-4 border-slate-50 ring-4 ring-orange-100/60 transition-transform group-hover:scale-110" />
                
                <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                  <span className="text-orange-500">3. Movement</span> – Guided walks
                </h3>
                <p className="mt-2 text-slate-500 font-semibold text-xs sm:text-sm leading-relaxed">
                  Guided walks and step goals made for your routine.
                </p>
              </div>

            </div>

            {/* Live CTA button pointing to assessment section */}
            <div className="pt-2">
              <a 
                href="#contact-me" 
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-orange-500 shadow-md group transition"
              >
                <span>Customize my 3-step formula</span>
                <ArrowRight className="w-4 h-4 text-orange-400 group-hover:text-white transition-transform group-hover:translate-x-1" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
