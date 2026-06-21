import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Heart, HelpCircle, Compass, Smile } from "lucide-react";

interface NavItem {
  name: string;
  hash: string;
  icon: React.ComponentType<{ className?: string; size?: number; strokeWidth?: number }>;
}

const NAV_ITEMS: NavItem[] = [
  {
    name: "Assessment",
    hash: "#assessment-section",
    icon: Sparkles
  },
  {
    name: "Transformations",
    hash: "#testimonials",
    icon: Heart
  },
  {
    name: "Desi Formula",
    hash: "#desi-way-formula",
    icon: Compass
  },
  {
    name: "FAQs",
    hash: "#faqs",
    icon: HelpCircle
  }
];

export default function NavBar() {
  const [activeTab, setActiveTab] = useState("Assessment");

  // Dynamic Scroll Tracking (Scroll-Spy)
  useEffect(() => {
    const handleScroll = () => {
      // Simple, robust margin/offset detection for high-fidelity active highlighting
      let currentSection = "Assessment";
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const item of NAV_ITEMS) {
        if (item.hash === "#assessment-section") continue;
        const el = document.querySelector(item.hash);
        if (el) {
          const rect = el.getBoundingClientRect();
          const topPosition = rect.top + window.scrollY;
          if (scrollPosition >= topPosition) {
            currentSection = item.name;
          }
        }
      }

      // Special check if we are at the very top
      if (window.scrollY < 200) {
        currentSection = "Assessment";
      }

      setActiveTab(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string, name: string) => {
    e.preventDefault();
    setActiveTab(name);
    
    // Smooth scrolling to section
    const targetEl = document.querySelector(hash);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (hash === "#assessment-section") {
      window.scrollTo({ top: 350, behavior: "smooth" });
    }
  };

  return (
    <div
      className="fixed bottom-3 sm:bottom-auto sm:top-5 left-1/2 -translate-x-1/2 z-50 select-none w-[92vw] max-w-[480px] sm:w-auto"
    >
      <div className="flex items-center justify-around sm:justify-start gap-1 sm:gap-2 bg-white/95 border border-slate-200/90 backdrop-blur-md py-1.5 px-2 rounded-full shadow-lg shadow-emerald-950/10">
        
        {/* Decorative mini badge at start of Navbar */}
        <div className="hidden lg:flex items-center gap-1.5 pl-2.5 pr-2 select-none border-r border-slate-100 mr-1 shrink-0">
          <Smile className="w-4 h-4 text-brand-green-600" />
          <span className="text-[10px] font-black uppercase text-brand-green-700 tracking-wider">Fitelo</span>
        </div>

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;

          return (
            <a
              key={item.name}
              href={item.hash}
              onClick={(e) => handleNavClick(e, item.hash, item.name)}
              className={`relative cursor-pointer text-[10px] sm:text-xs font-bold px-3 sm:px-4 py-2 sm:py-2.5 rounded-full transition-all duration-300 flex items-center justify-center gap-1.5 active:scale-95 shrink-0 ${
                isActive
                  ? "text-brand-green-600 font-black"
                  : "text-slate-500 hover:text-brand-green-600/80"
              }`}
            >
              <span className="shrink-0">
                <Icon size={14} strokeWidth={isActive ? 2.8 : 2} />
              </span>
              <span className="hidden xs:inline">{item.name}</span>
              
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 w-full bg-emerald-500/5 rounded-full -z-10 border border-emerald-500/10"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 25,
                  }}
                >
                  <div className="absolute top-0 sm:top-auto sm:bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2.5px] bg-brand-green-600 rounded-full">
                    <div className="absolute w-8 h-4 bg-brand-green-600/15 rounded-full blur-md -top-1 -left-1" />
                    <div className="absolute w-5 h-4 bg-emerald-500/20 rounded-full blur-sm -top-0.5 -left-0.5" />
                  </div>
                </motion.div>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}
