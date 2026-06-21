import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, Sparkles, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { SuccessStory } from "../types";
// @ts-expect-error - Webp imported assets are resolved dynamically by Vite
import transformBefore from "../assets/images/A1.webp";
// @ts-expect-error - Webp imported assets are resolved dynamically by Vite
import transformAfter from "../assets/images/A2.webp";
// @ts-expect-error - Webp imported assets are resolved dynamically by Vite
import transformFemaleBefore from "../assets/images/B1.webp";
// @ts-expect-error - Webp imported assets are resolved dynamically by Vite
import transformFemaleAfter from "../assets/images/B2.webp";
// @ts-expect-error - Webp imported assets are resolved dynamically by Vite
import transformCBefore from "../assets/images/C1.webp";
// @ts-expect-error - Webp imported assets are resolved dynamically by Vite
import transformCAfter from "../assets/images/C2.webp";

const TRANSFORMATIONS: SuccessStory[] = [
  {
    name: "Aditya Deshmukh",
    age: 32,
    location: "Pune",
    weightLost: "16 Kg",
    duration: "4 Months",
    condition: "Fat Loss & Slow Metabolism",
    beforeImg: transformBefore,
    afterImg: transformAfter,
    quote: "Fitelo completely transformed my lifestyle! I lost 16 Kg without giving up my favourite local home food or resorting to extreme diets. The daily tracking and simple food swaps kept me consistent. My energy levels and stamina have skyrocketed!"
  },
  {
    name: "Neha Goel",
    age: 34,
    location: "Mumbai",
    weightLost: "12 Kg",
    duration: "3 Months",
    condition: "Post-Pregnancy Correction",
    beforeImg: transformFemaleBefore,
    afterImg: transformFemaleAfter,
    quote: "Struggling thyroid issues and post-pregnancy stress, I didn't think simple home food could help me shed fat. No intense workouts, just healthy eating adjustments. Fitelo is wonderful!"
  },
  {
    name: "Dr. Ritik Bajaj",
    age: 31,
    location: "Chandigarh",
    weightLost: "15 Kg",
    duration: "4 Months",
    condition: "Pre-Diabetes & Slow Metabolism",
    beforeImg: transformCBefore,
    afterImg: transformCAfter,
    quote: "As a working clinician, I had no slot for tedious meal preps. Fitelo adapted paneer rolls, rotis, and buttermilk to keep my sugar indexes regulated and metabolism high. Simply remarkable."
  }
];

function TransformationCard({ story }: { story: SuccessStory; key?: any }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [containerWidth, setContainerWidth] = useState(400);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          setContainerWidth(entry.contentRect.width);
        }
      }
    });
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    e.stopPropagation();
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.stopPropagation();
    if (isDragging.current && e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    isDragging.current = false;
    e.stopPropagation();
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    e.stopPropagation();
    handleMove(e.clientX);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    isDragging.current = false;
    e.stopPropagation();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  return (
    <div id={`transformation-card-${story.name.toLowerCase().replace(/\s+/g, "-")}`} className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-150 flex flex-col h-full shadow-md hover:shadow-lg transition-all duration-300">
      {/* Before/After comparison slider centered */}
      <div 
        ref={containerRef}
        className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-md border border-slate-200 select-none cursor-ew-resize bg-slate-200 touch-none"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* After image - Always visible in backend */}
        <img
          src={story.afterImg}
          alt={`After ${story.name} Transformation`}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute right-3 top-3 bg-brand-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm uppercase z-10">
          After
        </div>

        {/* Before image - Overlaid and clipped */}
        <div 
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={story.beforeImg}
            alt={`Before ${story.name} Transformation`}
            className="absolute inset-0 h-full object-cover max-w-none"
            style={{ width: containerWidth }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute left-3 top-3 bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm uppercase">
            Before
          </div>
        </div>

        {/* Divider Line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white hover:bg-brand-green-100 cursor-ew-resize pointer-events-none shadow"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Drag Handle Button */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white text-brand-green-700 shadow-md border border-slate-200 flex items-center justify-center">
            <span className="text-xs font-black">↔</span>
          </div>
        </div>
      </div>

      {/* Control Instruction */}
      <p className="mt-2 text-[10px] text-gray-400 italic text-center">
        Drag/swipe to compare
      </p>

      {/* Content written UNDER image */}
      <div className="flex-1 flex flex-col pt-4">
        {/* Stars */}
        <div className="flex items-center gap-0.5 text-amber-500 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-current" />
          ))}
        </div>

        {/* Weight Shed & Duration */}
        <div className="text-brand-green-700 font-extrabold text-base flex items-center gap-1.5 leading-none">
          <span>{story.weightLost} Shed</span>
          <span className="text-slate-300 font-normal">|</span>
          <span className="text-slate-500 font-semibold text-xs">{story.duration}</span>
        </div>

        {/* Name and Age/Location */}
        <h3 className="font-display font-black text-lg text-slate-900 mt-2 leading-snug">
          {story.name} <span className="text-slate-400 text-xs font-normal">({story.age}, {story.location})</span>
        </h3>

        {/* Condition Tag */}
        <div className="mt-1 pb-3">
          <span className="inline-block px-2.5 py-0.5 bg-emerald-50 text-brand-green-700 text-[10px] font-extrabold rounded-md border border-emerald-100">
            {story.condition}
          </span>
        </div>

        {/* Quote in bubble */}
        <div className="relative mt-auto pt-3 border-t border-slate-200/60">
          <Quote className="absolute top-2 right-2 w-5 h-5 text-slate-100/80 transform rotate-180 pointer-events-none" />
          <p className="text-slate-600 relative z-10 leading-relaxed italic text-xs sm:text-[13px] font-medium pr-4">
            "{story.quote}"
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    const total = TRANSFORMATIONS.length;
    if (diff < -Math.floor(total / 2)) diff += total;
    if (diff > Math.floor(total / 2)) diff -= total;
    return diff;
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TRANSFORMATIONS.length);
  };

  const navigateToStory = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <div id="testimonials" className="bg-white py-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto relative animate-fade-in">
        
        {/* Centered Header of the section */}
        <div className="text-center max-w-3xl mx-auto mb-6 space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-orange-50 text-orange-600 text-xs font-black rounded-full uppercase tracking-wider border border-orange-200/50">
            <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
            Empowering Real Lives
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            50,000+ <span className="text-orange-500">Happy Transformations</span>
          </h2>
          <p className="text-slate-500 font-semibold text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
            Real stories of sustainable lifestyle correction. Read how we customize diet schedules utilizing regular home food with no starvation or chemicals.
          </p>
        </div>

        {/* 3 Images & Write-ups Stacked Card Slider implementation and overlay arrows */}
        <div className="relative px-2 xs:px-4 sm:px-8 mt-6">
          {/* Left Navigation Arrow */}
          <button
            onClick={handlePrev}
            aria-label="Previous story"
            className="absolute left-1 xs:left-3 sm:left-4 md:-left-4 lg:-left-8 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-orange-500 hover:bg-orange-600 border border-orange-500 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 pointer-events-none" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            onClick={handleNext}
            aria-label="Next story"
            className="absolute right-1 xs:right-3 sm:right-4 md:-right-4 lg:-right-8 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-orange-500 hover:bg-orange-600 border border-orange-500 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 pointer-events-none" />
          </button>

          {/* 3D Stacked Cards Container */}
          <div className="relative w-full h-[650px] xs:h-[610px] sm:h-[650px] md:h-[650px] lg:h-[650px] xl:h-[630px] flex items-center justify-center overflow-visible">
            {TRANSFORMATIONS.map((story, index) => {
              const rel = getRelativeOffset(index);
              const isActive = rel === 0;
              const zIndex = isActive ? 30 : 10;
              const scale = isActive ? 1 : 0.82;
              const opacity = isActive ? 1 : 0.35;
              
              const xOffset = rel === 0 
                ? "0%" 
                : rel === -1 
                ? (isMobile ? "-20%" : "-35%") 
                : (isMobile ? "20%" : "35%");
              
              const rotate = rel === 0 ? 0 : rel === -1 ? -4 : 4;

              return (
                <motion.div
                  key={index}
                  style={{ zIndex }}
                  animate={{
                    x: xOffset,
                    scale: scale,
                    opacity: opacity,
                    rotate: rotate,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 24,
                  }}
                  drag={isActive ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_event, info) => {
                    if (info.offset.x > 50) {
                      handlePrev();
                    } else if (info.offset.x < -50) {
                      handleNext();
                    }
                  }}
                  className={`absolute w-[74vw] xs:w-[78vw] sm:w-[350px] md:w-[380px] lg:w-[410px] top-1/3 sm:top-1/2 -translate-y-1/3 sm:-translate-y-1/2 transition-shadow ${
                    isActive ? "shadow-xl border-orange-200/25" : "pointer-events-none select-none"
                  }`}
                >
                  <TransformationCard story={story} />
                </motion.div>
              );
            })}
          </div>
        </div>



        {/* Clinical Statistics Grid */}
        <div className="mt-8 xs:mt-10 sm:mt-12 md:mt-12 lg:mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 bg-white p-8 rounded-2xl border border-slate-150 shadow-sm">
          <div className="text-center">
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-brand-green-700">99.2%</div>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Client Satisfaction Rate</p>
          </div>
          <div className="text-center border-l border-slate-100">
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-brand-green-700">9.4/10</div>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">PCOS Reversal Index</p>
          </div>
          <div className="text-center border-l border-slate-100">
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-brand-green-700">12,000+</div>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Thyroid Symptoms Controlled</p>
          </div>
          <div className="text-center border-l border-slate-100">
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-brand-green-700">No Pill</div>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">100% Home Food approach</p>
          </div>
        </div>
      </div>
    </div>
  );
}
