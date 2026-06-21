import React from "react";
import { motion } from "motion/react";
import { Trophy, ShieldCheck, Award, Star, CheckCircle2, Flame, Users } from "lucide-react";
// @ts-ignore
import ameyaPhoto from "../assets/images/DSC_7352.webp";

export default function TrainerProfile() {
  return (
    <section id="trainer-profile" className="w-full bg-slate-50/50 py-12 sm:py-16 border-y border-slate-100 overflow-hidden select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Subtle Decorative Background Blobs */}
        <div className="absolute top-1/4 -left-12 w-72 h-72 rounded-full bg-emerald-100/20 blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-1/4 -right-12 w-80 h-80 rounded-full bg-orange-100/10 blur-3xl pointer-events-none -z-10" />

        {/* HEADER DETAILS & STATS GRID (Now positioned above the profile picture on Desktop too) */}
        <div className="w-full text-center flex flex-col items-center mb-8 lg:mb-12">
          {/* Badges line */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50 border border-orange-100 text-orange-600 text-[10px] sm:text-xs font-black rounded-full uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              Fitness Coach
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-100 text-brand-green-700 text-[10px] sm:text-xs font-black rounded-full uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              ACE Certified
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-100 text-sky-600 text-[10px] sm:text-xs font-black rounded-full uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5" />
              ISSA Certified Nutritionist
            </span>
          </div>
          
          <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] sm:leading-none mb-6">
            Hi, I’m <span className="text-orange-500 font-extrabold">Ameya Namjoshi</span>
          </h3>

          {/* Quick stats counter grid */}
          <div className="grid grid-cols-3 gap-2 sm:gap-6 border-y border-slate-100 py-4 w-full max-w-xl select-none mx-auto">
            <div className="text-center space-y-0.5">
              <div className="font-display font-black text-2xl sm:text-3.5xl text-orange-600 tracking-tight">12+</div>
              <div className="text-[9px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider leading-tight">Years Experience</div>
            </div>
            <div className="text-center space-y-0.5">
              <div className="font-display font-black text-2xl sm:text-3.5xl text-emerald-600 tracking-tight">300+</div>
              <div className="text-[9px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider leading-tight">Real Transformations</div>
            </div>
            <div className="text-center space-y-0.5">
              <div className="font-display font-black text-2xl sm:text-3.5xl text-sky-600 tracking-tight">4+ Yrs</div>
              <div className="text-[9px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider leading-tight">Average Retention</div>
            </div>
          </div>
        </div>

        {/* TWO-COLUMN GRID: Left = Portrait, Right = Bio text and CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* COLUMN 1: GIANT COACH PORTRAIT (Desktop Only) */}
          <div className="hidden lg:flex lg:col-span-5 justify-center py-0">
            {/* Perfectly sized 3:4 portrait card with no custom rotation overflows */}
            <div className="relative w-full max-w-[480px] aspect-[3/4] select-none bg-slate-100 rounded-3xl overflow-hidden shadow-xl border border-slate-100/10">
              <img
                src={ameyaPhoto}
                alt="Ameya Namjoshi - Fitness Coach & Celebrity Trainer"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover bg-transparent select-none transition-transform duration-300 hover:scale-[1.02]"
              />

              {/* Floating Highlight Tag */}
              <div className="absolute top-4 right-4 z-20 bg-slate-900/95 backdrop-blur-sm text-white rounded-2xl p-3 shadow-xl border border-slate-800/80 max-w-xs flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center text-white shrink-0">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-bold text-slate-400 leading-none uppercase tracking-wider">Celebrity Trainer</div>
                  <div className="text-xs font-black text-white tracking-tight leading-none mt-1">Trained Actor Aamir Khan</div>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2: BIO NARRATIVE AND CTA */}
          <div className="lg:col-span-7 space-y-4 lg:space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">

            {/* COACH PORTRAIT (Mobile Only - Positioned right under Name & Stats with tight bounds) */}
            <div className="lg:hidden flex justify-center py-2 w-full">
              {/* Perfectly proportioned 3:4 aspect-ratio bounding box for the portrait photo */}
              <div className="relative w-full max-w-[340px] aspect-[3/4] select-none bg-slate-100 rounded-2xl overflow-hidden shadow-lg border border-slate-100/10">
                <img
                  src={ameyaPhoto}
                  alt="Ameya Namjoshi - Fitness Coach & Celebrity Trainer"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover bg-transparent select-none transition-transform duration-300 hover:scale-[1.02]"
                />

                {/* Floating Highlight Tag - Perfectly proportioned for mobile bounds */}
                <div className="absolute bottom-2 right-2 z-20 bg-slate-900/95 backdrop-blur-sm text-white rounded-xl p-2 sm:p-2.5 shadow-xl border border-slate-800/80 max-w-[170px] sm:max-w-[200px] flex items-center gap-2 shrink-0">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white shrink-0">
                    <Trophy className="w-4 h-4 text-white shrink-0" />
                  </div>
                  <div className="text-left leading-tight">
                    <div className="text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-wider">Celebrity Trainer</div>
                    <div className="text-[10px] sm:text-xs font-black text-white tracking-tight leading-tight mt-0.5">Trained Actor Aamir Khan</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main bio narrative */}
            <div className="space-y-4 text-slate-650 text-sm sm:text-base leading-relaxed font-medium">
              <p className="font-bold text-slate-800 text-base sm:text-lg">
                I’m a certified fitness and lifestyle transformation coach with 12 years of experience and 300+ real transformations. I’ve trained IT professionals, business owners, doctors - and Bollywood actor Aamir Khan.
              </p>
              
              <p>
                I work with a <span className="text-slate-900 font-bold underline decoration-orange-500/30 decoration-2">limited number of clients at a time</span>, so every person I take on gets my full attention - not a generic plan that gets ignored after week one.
              </p>

              <p>
                My approach is simple. I find out exactly what’s blocking you - your schedule, your injuries, your eating habits, your lifestyle - and I <span className="text-slate-950 font-bold block sm:inline">build a system around that</span>. Not around someone else’s ideal week.
              </p>

              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-150/70 shadow-sm space-y-2 mt-2 text-left w-full">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm sm:text-base">
                  <Flame className="w-4 h-4 text-orange-500 animate-pulse shrink-0" />
                  <span>The Accountability Advantage</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-normal font-medium">
                  Most programs give you a workout and a diet chart and leave you alone with it. I don’t. I will follow up. I adjust the plan. I stay with you through the weeks when motivation disappears. Because that’s when results actually get built.
                </p>
              </div>

              <p className="pt-1">
                Clients pay for expert guidance, accountability, personalised coaching, and real results. Not for a PDF. And the proof is in 300+ transformations - and clients who have stayed with me for 4 years and counting.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-center lg:justify-start gap-2 w-full">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
              <p className="text-xs sm:text-sm font-semibold text-slate-800 italic">
                "If you follow the plan, results will follow. Simple as that."
              </p>
            </div>

            {/* Call to action arrow element triggering assessment scroll */}
            <div className="pt-2 pb-1 flex justify-center lg:justify-start w-full">
              <a
                href="#assessment-section"
                id="btn-profile-cta"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-black uppercase tracking-wider shadow-lg shadow-orange-500/15 hover:shadow-orange-500/25 active:scale-[0.98] transition-all cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("assessment-section")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>Start Your Transformation</span>
                <Star className="w-4 h-4 text-amber-200 fill-amber-200 animate-pulse" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
