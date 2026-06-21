import React from "react";
import { Check, X, AlertTriangle, Sparkles, Trophy } from "lucide-react";
// @ts-ignore
import ameyaLogo from "./11.png";

interface ComparisonRow {
  feature: string;
  fitelo: { text: string; status: "success" };
  otherBrands: { text: string; status: "error" | "warning" };
  instaDietitians: { text: string; status: "error" | "warning" };
  diyDiets: { text: string; status: "error" | "warning" };
}

const comparisonData: ComparisonRow[] = [
  {
    feature: "Tailored Lifestyle Plans",
    fitelo: { text: "Customized for 12-hr hectic routines", status: "success" },
    otherBrands: { text: "Generic default PDFs", status: "error" },
    instaDietitians: { text: "One-time static advice", status: "warning" },
    diyDiets: { text: "Copied random blogs", status: "error" },
  },
  {
    feature: "Diet & Food Flexibility",
    fitelo: { text: "Eat Rotis, local rice & cheat meals", status: "success" },
    otherBrands: { text: "Boiled green salads only", status: "warning" },
    instaDietitians: { text: "Extreme, tasteless protocols", status: "warning" },
    diyDiets: { text: "Starvation or sudden fasting", status: "error" },
  },
  {
    feature: "Personalized Daily Coaching",
    fitelo: { text: "Direct 1-on-1 certified dietitian companion", status: "success" },
    otherBrands: { text: "Generic automated bot chat", status: "error" },
    instaDietitians: { text: "Weekly group call updates", status: "error" },
    diyDiets: { text: "Zero accountability", status: "error" },
  },
  {
    feature: "No Expensive Gym Fees",
    fitelo: { text: "100% Home prep & walk guides", status: "success" },
    otherBrands: { text: "Upsell gym partnerships", status: "warning" },
    instaDietitians: { text: "Push costly pills/supplements", status: "warning" },
    diyDiets: { text: "Random YouTube exercises", status: "error" },
  },
  {
    feature: "Clinical Condition Focus",
    fitelo: { text: "Reverse PCOS, Thyroid, & Fatty Liver", status: "success" },
    otherBrands: { text: "Ignore medical concerns", status: "error" },
    instaDietitians: { text: "No professional credentials", status: "error" },
    diyDiets: { text: "Dangerous untested trends", status: "error" },
  },
  {
    feature: "Permanent Habit Building",
    fitelo: { text: "94% Long-term weight maintenance", status: "success" },
    otherBrands: { text: "Crash diets with quick relapse", status: "warning" },
    instaDietitians: { text: "Short-term temporary boost", status: "warning" },
    diyDiets: { text: "Quit within first 14 days", status: "error" },
  }
];

export default function WhyChooseFitelo() {
  return (
    <section id="why-choose-me" className="w-full bg-white py-8 sm:py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-orange-50 text-orange-600 text-xs font-black rounded-full uppercase tracking-wider border border-orange-200/50">
            <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
            Better results. Guaranteed.
          </span>
          <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Why Choose <span className="text-orange-500">Me as Your Trainer?</span>
          </h2>
          <p className="text-slate-500 font-semibold text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
            Transforming your health isn't about counting every grain or stressing in the gym. Let me handle the scientific macro balancing, medical diagnostics adjustments, and delicious local food swap recipes while you work.
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-orange-500 border-2 border-white flex items-center justify-center text-[10px] font-black text-white">A</div>
              <div className="w-8 h-8 rounded-full bg-amber-500 border-2 border-white flex items-center justify-center text-[10px] font-black text-white">S</div>
              <div className="w-8 h-8 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-[10px] font-black text-white">R</div>
            </div>
            <p className="text-[11px] sm:text-xs font-bold text-slate-500">
              ⭐ Trusted by <span className="text-orange-600 font-extrabold">2 Lakh+ Busy Indians</span> globally.
            </p>
          </div>
        </div>

        {/* Comparison Table Container */}
        <div className="max-w-5xl mx-auto w-full overflow-x-auto pb-4 scrollbar-thin">
          <div className="min-w-[760px] bg-white rounded-[32px] border border-orange-100/90 shadow-[0_20px_50px_rgba(249,115,22,0.05)] p-5">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    {/* Feature Label */}
                    <th className="w-1/4 py-4 px-4 text-left text-slate-400 font-black tracking-wider text-xs uppercase">
                      Core Program
                    </th>
                    
                    {/* ME Column (Highlighted Primary comparison block in crisp white styling) */}
                    <th className="relative w-1/4 py-6 px-4 bg-orange-50/50 text-slate-900 rounded-2xl font-display text-center border-2 border-orange-500/80 shadow-sm">
                      <div className="absolute top-0 inset-x-0 h-1.5 bg-orange-500 rounded-t-sm" />
                      <div className="flex flex-col items-center justify-center gap-1">
                        <span className="bg-orange-500 text-white text-[9px] font-black tracking-widest px-2.5 py-0.5 rounded-full uppercase mb-1">
                          RECOMMENDED
                        </span>
                        <div className="flex items-center justify-center py-1">
                          <img 
                            src={ameyaLogo} 
                            alt="Fitelo Logo" 
                            className="h-6 sm:h-8 md:h-10 w-auto object-contain"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    </th>
                    
                    {/* Other Columns */}
                    <th className="w-1/6 py-4 px-4 text-center text-slate-400 font-bold text-xs uppercase tracking-wider">
                      Gym Trainers
                    </th>
                    <th className="w-1/6 py-4 px-4 text-center text-slate-400 font-bold text-xs uppercase tracking-wider">
                      Insta Admins
                    </th>
                    <th className="w-1/6 py-4 px-4 text-center text-slate-400 font-bold text-xs uppercase tracking-wider">
                      Fad DIY Diets
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, idxLast) => {
                    const isLastRow = idxLast === comparisonData.length - 1;
                    return (
                      <tr 
                        key={idxLast} 
                        className="border-t border-slate-100 hover:bg-orange-50/10 transition-colors"
                      >
                        {/* Feature column */}
                        <td className="py-5 px-4 text-left font-display text-slate-900 font-black text-xs sm:text-sm">
                          {row.feature}
                        </td>
                        
                        {/* Fitelo Column Group */}
                        <td className={`py-5 px-4 bg-orange-50/30 text-center border-x-2 border-orange-500/80 ${isLastRow ? "rounded-b-2xl border-b-2 border-orange-500/80 pb-6" : ""}`}>
                          <div className="flex items-start justify-center gap-2 text-left max-w-[150px] mx-auto">
                            <div className="p-0.5 bg-emerald-500 rounded-md text-white mt-0.5 shrink-0 shadow-sm">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </div>
                            <span className="text-emerald-900 font-black text-xs sm:text-sm leading-tight">
                              {row.fitelo.text}
                            </span>
                          </div>
                        </td>
                        
                        {/* Gym Trainers */}
                        <td className="py-5 px-4 text-center">
                          <div className="flex items-start justify-center gap-1.5 text-left max-w-[120px] mx-auto">
                            {row.otherBrands.status === "error" ? (
                              <X className="w-4 h-4 text-rose-500 stroke-[3.5] shrink-0 mt-0.5" />
                            ) : (
                              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                            )}
                            <span className="text-slate-500 font-semibold text-xs leading-tight">
                              {row.otherBrands.text}
                            </span>
                          </div>
                        </td>

                        {/* Insta Admins */}
                        <td className="py-5 px-4 text-center">
                          <div className="flex items-start justify-center gap-1.5 text-left max-w-[120px] mx-auto">
                            {row.instaDietitians.status === "error" ? (
                              <X className="w-4 h-4 text-rose-500 stroke-[3.5] shrink-0 mt-0.5" />
                            ) : (
                              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                            )}
                            <span className="text-slate-500 font-semibold text-xs leading-tight">
                              {row.instaDietitians.text}
                            </span>
                          </div>
                        </td>

                        {/* DIY Diets */}
                        <td className="py-5 px-4 text-center">
                          <div className="flex items-start justify-center gap-1.5 text-left max-w-[120px] mx-auto">
                            {row.diyDiets.status === "error" ? (
                              <X className="w-4 h-4 text-rose-500 stroke-[3.5] shrink-0 mt-0.5" />
                            ) : (
                              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                            )}
                            <span className="text-slate-500 font-semibold text-xs leading-tight">
                              {row.diyDiets.text}
                            </span>
                          </div>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            
            <div className="lg:hidden text-center mt-3">
              <span className="text-[10px] text-slate-400 font-semibold bg-slate-100 px-3 py-1.5 rounded-full">
                Swipe left/right to view all columns ↔️
              </span>
            </div>
          </div>

      </div>
    </section>
  );
}
