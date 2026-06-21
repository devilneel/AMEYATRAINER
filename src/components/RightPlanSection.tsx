import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";
// @ts-ignore
import womanDonutPng from "../assets/images/woman_donut_diet.png";

export default function RightPlanSection() {
  const handleScrollToBooking = () => {
    const el = document.getElementById("range-height") || document.getElementById("btn-quiz-next") || document.documentElement;
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section className="w-full bg-orange-50/60 pt-8 sm:pt-12 pb-0 relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        
        {/* Left Column Text content */}
        <div className="lg:col-span-7 pb-8 sm:pb-12 space-y-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-orange-50 text-orange-600 text-xs font-black rounded-full uppercase tracking-wider border border-orange-200/50">
              <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
              Empowered Decision
            </span>
            <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
              The Right Plan <span className="text-orange-500">Changes Everything.</span>
            </h2>
            <p className="text-slate-500 font-semibold text-xs sm:text-sm leading-relaxed max-w-lg">
              That's why 2 lakh+ people chose Fitelo.
            </p>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xl">
            <p className="font-semibold">
              Between busy workdays, family responsibilities, and confusing diets, staying fit feels impossible. You try, you slip, and you restart again. Sound familiar?
            </p>
            <p className="font-semibold text-gray-700">
              It's not your willpower that's broken — it's the system you've been following.
            </p>

            <div className="py-2">
              <span className="block font-display font-extrabold text-gray-950 uppercase tracking-widest text-xs mb-2">
                You're stuck in the loop:
              </span>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-black">
                <span className="bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-lg text-rose-700">Start</span>
                <span className="text-gray-400">→</span>
                <span className="bg-amber-50 border border-amber-100 px-3 py-1.5 rounded-lg text-amber-700">Struggle</span>
                <span className="text-gray-400">→</span>
                <span className="bg-red-50 border border-red-100 px-3 py-1.5 rounded-lg text-red-700">Quit</span>
                <span className="text-gray-400">→</span>
                <span className="bg-gray-100 border border-gray-200 px-3 py-1.5 rounded-lg text-gray-700">Repeat</span>
              </div>
            </div>

            <p className="font-bold text-gray-900 text-sm sm:text-base border-l-4 border-brand-green-500 pl-3">
              But the problem isn't you — it's the plan.
            </p>
          </div>

          <div className="pt-4 flex flex-col items-start gap-2">
            <button
              onClick={handleScrollToBooking}
              id="btn-right-plan-consultation"
              className="w-full sm:w-auto bg-brand-green-600 hover:bg-brand-green-700 hover:scale-[1.02] active:scale-[0.98] text-white font-display text-sm sm:text-base font-black px-8 py-4 rounded-2xl transition shadow-[0_6px_20px_rgba(249,115,22,0.25)] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Book Your Consultation Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-gray-500 pl-1 block sm:inline">
              Book Now & Get up to 30% Off
            </span>
          </div>
        </div>

        {/* Right Column Custom generated image aligned beautifully - No Frame, Full Image */}
        <div className="lg:col-span-5 relative flex justify-center items-end self-end">
          <div className="max-w-sm sm:max-w-md w-full flex items-end">
            <img
              src={womanDonutPng}
              alt="Woman eating donut struggle swap"
              className="w-full h-auto object-contain block mt-auto -mb-1.5"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
