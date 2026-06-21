import React from "react";
import { motion } from "motion/react";
import { Gift, Sparkles, Hotel, Utensils, Wine } from "lucide-react";

// Self-contained cn utility function to guarantee type safety and prevent relative import errors
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

interface DisplayCardProps {
  className?: string;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  date?: string;
  iconClassName?: string;
  titleClassName?: string;
  key?: React.Key;
  onClick?: () => void;
}

function DisplayCard({
  className,
  icon = <Sparkles className="w-4 h-4 text-orange-500" />,
  title = "Featured",
  description = "Discover amazing content",
  date = "Just now",
  iconClassName = "text-orange-500",
  titleClassName = "text-orange-500",
  onClick,
}: DisplayCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "relative flex h-40 w-[18.5rem] xs:w-[21rem] sm:w-[23rem] -skew-y-[6deg] select-none flex-col justify-between rounded-2xl border-2 border-orange-200 bg-white px-5 py-4 transition-all duration-500 hover:border-orange-500 hover:scale-[1.04] hover:shadow-xl shadow-md [&>*]:flex [&>*]:items-center [&>*]:gap-2 overflow-hidden z-10",
        className
      )}
      style={{
        WebkitMaskImage: "linear-gradient(to right, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 1) 45%, rgba(0, 0, 0, 0.8) 60%, rgba(0, 0, 0, 0.3) 78%, rgba(0, 0, 0, 0) 95%)",
        maskImage: "linear-gradient(to right, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 1) 45%, rgba(0, 0, 0, 0.8) 60%, rgba(0, 0, 0, 0.3) 78%, rgba(0, 0, 0, 0) 95%)",
      }}
    >
      <div className="flex items-center gap-2">
        <span className="relative inline-block rounded-full bg-orange-50 p-2 border border-orange-100 shrink-0">
          {icon}
        </span>
        <p className={cn("text-base sm:text-lg font-black tracking-tight", titleClassName)}>{title}</p>
      </div>
      <p className="font-extrabold text-slate-800 text-sm sm:text-base leading-snug tracking-tight my-1">{description}</p>
      <p className="text-slate-500 text-xs font-semibold italic">{date}</p>
    </div>
  );
}

export default function FastActionBonuses() {
  const [activeIndex, setActiveIndex] = React.useState(2);

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("assessment-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const rawBonuses = [
    {
      title: "Bonus #1",
      description: 'The "Executive Travel" Protocol',
      date: "✔ Stay lean while living in hotels",
      icon: <Hotel className="w-4 h-4 text-orange-500" />,
      titleClassName: "text-orange-500",
    },
    {
      title: "Bonus #2",
      description: 'The "Client Dinner" Cheat Sheet',
      date: "✔ Italian, Indian, or Chinese smart swaps",
      icon: <Utensils className="w-4 h-4 text-orange-500" />,
      titleClassName: "text-orange-500",
    },
    {
      title: "Bonus #3",
      description: "Alcohol & Social Guide",
      date: "✔ Enjoy your drink without the beer belly",
      icon: <Wine className="w-4 h-4 text-orange-500" />,
      titleClassName: "text-orange-500",
    },
  ];

  return (
    <section id="fast-action-bonuses" className="w-full bg-white py-12 sm:py-20 border-y border-slate-100 relative overflow-hidden select-none">
      {/* Subtle Pattern Overlay - Using Warm Amber Orange */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:16px_16px]" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* COLUMN 1: HEADER & CTA (On mobile: top, On desktop: left) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50 border border-orange-100 text-orange-600 text-[10px] sm:text-xs font-black uppercase tracking-widest rounded-full animate-bounce">
                <Gift className="w-3.5 h-3.5" />
                Limited Offer
              </div>
              
              <h2 className="font-display text-lg xs:text-xl sm:text-2xl lg:text-3.5xl font-black text-slate-900 tracking-tight leading-tight">
                🎁 FAST ACTION BONUSES <br className="hidden lg:block" />
                <span className="text-orange-500 font-extrabold block mt-1 text-sm xs:text-base sm:text-lg lg:text-2xl leading-none">(If you apply today)</span>
              </h2>
              
              <p className="text-[11px] xs:text-xs sm:text-sm lg:text-base text-slate-500 font-medium max-w-md mx-auto lg:mx-0 leading-relaxed">
                Secure these premium life-changing guides alongside your coaching program to accelerate your results!
              </p>
            </div>

            {/* CTA Buttons (Visible on Desktop only) */}
            <div className="hidden lg:flex flex-col items-start gap-3.5 text-left w-full mt-4">
              <a
                href="#assessment-section"
                id="btn-bonus-cta"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-black uppercase tracking-wider shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all cursor-pointer shrink-0"
                onClick={handleCtaClick}
              >
                <span>Book Your Metabolic Audit</span>
                <Sparkles className="w-4 h-4 text-amber-200 fill-amber-200 animate-pulse" />
              </a>
              <p className="text-[10px] sm:text-xs font-semibold text-slate-400 max-w-md leading-tight pl-2">
                *Bonus access is automatically applied upon completion of your lifestyle assessment.
              </p>
            </div>

          </div>

          {/* COLUMN 2: 3D Stack Arena (On mobile: middle, On desktop: right) */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center min-h-[340px] sm:min-h-[400px] lg:min-h-[450px] relative w-full overflow-visible">
            {/* Shift cards slightly on desktop to balance the margin skew effect */}
            <div className="grid [grid-template-areas:'stack'] place-items-center opacity-100 ease-out duration-700 overflow-visible lg:-translate-x-12 xl:-translate-x-8">
              {rawBonuses.map((card, index) => {
                const depthIndex = (index - activeIndex + 3) % 3;
                let finalClass = "";

                if (depthIndex === 0) {
                  finalClass = "[grid-area:stack] translate-x-8 translate-y-6 sm:translate-x-24 sm:translate-y-16 hover:-translate-y-2 z-30 cursor-pointer border-orange-400 grayscale-0 transition-all duration-500 opacity-100 scale-100 shadow-xl";
                } else if (depthIndex === 2) {
                  finalClass = "[grid-area:stack] translate-x-4 translate-y-3 sm:translate-x-12 sm:translate-y-8 hover:-translate-y-6 z-20 cursor-pointer border-orange-200 grayscale-[35%] opacity-90 transition-all duration-500 scale-95 before:absolute before:inset-0 before:bg-white/40 before:rounded-2xl shadow-md";
                } else {
                  finalClass = "[grid-area:stack] translate-x-0 translate-y-0 hover:-translate-y-12 z-10 cursor-pointer border-orange-100 grayscale-[60%] opacity-80 transition-all duration-500 scale-90 before:absolute before:inset-0 before:bg-white/50 before:rounded-2xl shadow-sm";
                }

                return (
                  <DisplayCard 
                    key={index}
                    className={finalClass}
                    icon={card.icon}
                    title={card.title}
                    description={card.description}
                    date={card.date}
                    iconClassName="text-orange-500"
                    titleClassName={card.titleClassName}
                    onClick={() => setActiveIndex(index)}
                  />
                );
              })}
            </div>
            

          </div>

          {/* CTA Bottom Section (Visible only on Mobile & Tablet, hidden on desktop to avoid layout conflicts) */}
          <div className="lg:hidden mt-6 flex flex-col items-center justify-center gap-3.5 text-center w-full">
            <a
              href="#assessment-section"
              id="btn-bonus-cta-mobile"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-black uppercase tracking-wider shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all cursor-pointer"
              onClick={handleCtaClick}
            >
              <span>Book Your Metabolic Audit</span>
              <Sparkles className="w-4 h-4 text-amber-200 fill-amber-200 animate-pulse" />
            </a>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-400 max-w-sm leading-tight text-center">
              *Bonus access is automatically applied upon completion of your lifestyle assessment.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
