import React, { useState, useEffect, useRef } from "react";
import { Users, Award, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

interface CounterProps {
  endValue: number;
  duration: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

function AnimatedCounter({ endValue, duration, suffix = "", prefix = "", decimals = 0 }: CounterProps) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Easing out quad formula for super smooth slow-down
      const easeProgress = progress * (2 - progress);
      const currentValue = easeProgress * endValue;
      
      setCount(currentValue);
      countRef.current = currentValue;

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(endValue);
      }
    };
    window.requestAnimationFrame(step);
  }, [endValue, duration]);

  const formattedCount = count.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span className="font-display font-black tracking-tight text-slate-900">
      {prefix}
      {formattedCount}
      {suffix}
    </span>
  );
}

export default function VerifiedSuccessMetrics() {
  return (
    <div className="w-full bg-orange-50/30 border border-orange-100/70 rounded-3xl p-5 sm:p-6 shadow-[0_12px_30px_rgba(249,115,22,0.02)]">
      <div className="flex items-center gap-1.5 mb-4">
        <div className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
        <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 inline text-orange-500" /> Live Social Proof & Clinical Records
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:gap-6 divide-x divide-orange-100/60">
        
        {/* Metric 1: Clients Served */}
        <div className="flex flex-col items-center justify-center text-center px-1 sm:px-2 space-y-1">
          <div className="w-8 h-8 rounded-full bg-orange-100/50 flex items-center justify-center text-orange-600 mb-1">
            <Users className="w-4 h-4" />
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl">
            <AnimatedCounter endValue={200000} duration={1500} suffix="+" />
          </div>
          <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Clients Served
          </p>
          <span className="text-[9px] font-semibold text-orange-600/80 uppercase">
            Global Busy Indians
          </span>
        </div>

        {/* Metric 2: Success Rate */}
        <div className="flex flex-col items-center justify-center text-center px-1 sm:px-2 space-y-1">
          <div className="w-8 h-8 rounded-full bg-orange-100/50 flex items-center justify-center text-orange-600 mb-1">
            <Award className="w-4 h-4" />
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl text-orange-500">
            <AnimatedCounter endValue={99.4} duration={1500} suffix="%" decimals={1} />
          </div>
          <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Success Rate
          </p>
          <span className="text-[9px] font-semibold text-emerald-600 uppercase flex items-center gap-0.5">
            <TrendingUp className="w-2.5 h-2.5 inline" /> Symptoms Reversed
          </span>
        </div>

        {/* Metric 3: Weight Lost */}
        <div className="flex flex-col items-center justify-center text-center px-1 sm:px-2 space-y-1">
          <div className="w-8 h-8 rounded-full bg-orange-100/50 flex items-center justify-center text-orange-600 mb-1">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl">
            <AnimatedCounter endValue={1825000} duration={1500} suffix="+" />
          </div>
          <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Kgs Shed
          </p>
          <span className="text-[9px] font-semibold text-orange-600/80 uppercase">
            Pure Fat Oxidised
          </span>
        </div>

      </div>
    </div>
  );
}
