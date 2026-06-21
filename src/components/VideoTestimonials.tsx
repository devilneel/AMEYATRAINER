import React, { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";
import { Play, Pause, Volume2, VolumeX, ChevronLeft, ChevronRight, Video, Sparkles, Star, Quote } from "lucide-react";

// @ts-ignore
import videoAsit from "./Asit and anupama.mp4";
// @ts-ignore
import videoHarsh from "./Harsh sing.MOV";
// @ts-ignore
import videoSneha from "./Sneha.MOV";

interface VideoTestimonial {
  name: string;
  role: string;
  tags: string[];
  loss: string;
  story: string;
  videoUrl: any;
  duration: string;
  poster: string;
}

const TESTIMONIALS: VideoTestimonial[] = [
  {
    name: "Sneha",
    role: "PCOS & Acne Correction Client",
    tags: ["PCOS Reversal", "Clear Skin Solution", "Sustainable Diet"],
    loss: "12 Kg Shed",
    story: "After struggling with stubborn hormonal acne and unpredictable PCOS symptoms for years, Coach Ameya's customized diet approach reversed my symptoms completely—no intense gym or medication required!",
    videoUrl: videoSneha,
    duration: "4 Months",
    poster: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600&h=800"
  },
  {
    name: "Asit & Anupama",
    role: "Couple Transformation",
    tags: ["Diabetes Management", "Better Energy Levels", "Home Cooking Only"],
    loss: "22 Kg Combined Shed",
    story: "As a couple, maintaining dual diet structures was exhausting. Ameya curated customized home-cooked plans adapting typical rotis and subzis. Our energy levels are high, and diabetes markers are safely in check!",
    videoUrl: videoAsit,
    duration: "6 Months",
    poster: "https://images.unsplash.com/photo-1581579438747-1dc8d1e0ca96?auto=format&fit=crop&q=80&w=600&h=800"
  },
  {
    name: "Harsh Singh",
    role: "Corporate Executive",
    tags: ["Hectic Routine", "12-Hr Shift Adaptability", "Fat Loss"],
    loss: "15 Kg Shed",
    story: "With a demanding 12-hour corporate schedule, I had zero prep time. Ameya adjusted easy cafeteria swap strategies and small changes that let me lose 15 kg with total absolute accountability.",
    videoUrl: videoHarsh,
    duration: "5 Months",
    poster: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600&h=800"
  }
];

function VideoCard({ item }: { item: VideoTestimonial }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showFinishedOverlay, setShowFinishedOverlay] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
      setShowFinishedOverlay(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    setShowFinishedOverlay(true);
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-slate-150/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full select-none">
      {/* Video Stage Frame */}
      <div 
        className="relative aspect-[9/16] bg-slate-950 w-full group overflow-hidden cursor-pointer"
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          src={item.videoUrl}
          playsInline
          loop={false}
          onEnded={handleVideoEnded}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
          referrerPolicy="no-referrer"
          muted={isMuted}
        />

        {/* Ambient Darkened Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 opacity-70 group-hover:opacity-60 transition-opacity" />

        {/* Top Header Tags Overlay */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <span className="px-3 py-1 bg-orange-500 text-white text-[10px] sm:text-xs font-black rounded-lg shadow-md tracking-wider uppercase">
            {item.loss}
          </span>
          <span className="px-2.5 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold rounded-md">
            {item.duration}
          </span>
        </div>

        {/* Center Control State Play/Pause HUD Element */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ 
              scale: isPlaying ? 0.9 : 1, 
              opacity: isPlaying ? 0 : 1 
            }}
            transition={{ duration: 0.25 }}
            className="w-16 h-16 rounded-full bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center shadow-2xl border border-white/25 active:scale-95 transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current text-white" />
            ) : (
              <Play className="w-6 h-6 fill-current text-white translate-x-0.5" />
            )}
          </motion.div>
        </div>

        {/* Completed/Ended Replay Banner */}
        {showFinishedOverlay && (
          <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-2 text-white z-10 transition-all">
            <Play className="w-10 h-10 text-orange-400 fill-current animate-bounce" />
            <span className="text-xs font-extrabold tracking-wider uppercase text-slate-200">Replay Journey</span>
          </div>
        )}

        {/* Bottom Interactive HUD Overlaid Controls */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between z-10 select-none">
          {/* Client Micro Credentials */}
          <div className="text-left text-white drop-shadow-md">
            <h4 className="font-display font-black text-lg sm:text-xl tracking-tight text-white leading-none">
              {item.name}
            </h4>
            <p className="text-[11px] sm:text-xs font-bold text-orange-200/90 tracking-tight mt-1 leading-none">
              {item.role}
            </p>
          </div>

          {/* Audio Volume Controller */}
          <button
            onClick={toggleMute}
            className="w-10 h-10 rounded-xl bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/10 text-white flex items-center justify-center active:scale-90 transition-all cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-rose-300" />
            ) : (
              <Volume2 className="w-4 h-4 text-slate-100" />
            )}
          </button>
        </div>
      </div>

      {/* Written Narrative Section beneath the stage */}
      <div className="p-5 flex-1 flex flex-col bg-slate-50">
        {/* Core Tag list */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {item.tags.map((tag, idx) => (
            <span 
              key={idx} 
              className="px-2 py-0.5 bg-slate-200/60 border border-slate-300/30 text-slate-700 text-[9px] sm:text-[10px] font-black rounded-md tracking-wide uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Story Quotes Bubble */}
        <div className="relative pt-3 border-t border-slate-200/60 mt-auto">
          <Quote className="absolute top-2 right-1 w-5 h-5 text-slate-200 transform rotate-180 pointer-events-none" />
          <p className="text-slate-600 font-medium text-xs sm:text-[13px] leading-relaxed italic pr-4 text-left">
            "{item.story}"
          </p>
        </div>
      </div>
    </div>
  );
}

export default function VideoTestimonials() {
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
    const total = TESTIMONIALS.length;
    if (diff < -Math.floor(total / 2)) diff += total;
    if (diff > Math.floor(total / 2)) diff -= total;
    return diff;
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const navigateToStory = (index: number) => {
    setActiveIndex(index);
  };

  const touchStart = useRef<number>(0);

  const handleTouchStartX = (e: React.TouchEvent) => {
    touchStart.current = e.changedTouches[0].clientX;
  };

  const handleTouchEndX = (e: React.TouchEvent) => {
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart.current - touchEnd;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
  };

  return (
    <section id="video-testimonials" className="bg-white py-8 sm:py-12 border-y border-slate-100 overflow-x-clip overflow-y-visible select-none relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Decorative Background Blob */}
        <div className="absolute top-1/2 -right-24 w-96 h-96 rounded-full bg-orange-100/20 blur-3xl pointer-events-none -z-10" />

        {/* Header HUD Block */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-6 gap-4">
          <div className="text-left space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-orange-50 text-orange-600 text-xs font-black rounded-full uppercase tracking-wider border border-orange-200/50">
              <Video className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
              Watch Real Progress
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Watch Their <span className="text-orange-500">Transformations</span>
            </h2>
            <p className="text-slate-500 font-semibold text-xs sm:text-sm leading-relaxed">
              Hear directly from doctors, managers, and busy mothers who walked the lifestyle correction route with Coach Ameya.
            </p>
          </div>
        </div>

        {/* 3D Stacked Cards Slider Wrapper */}
        <div className="relative px-2 xs:px-4 sm:px-8 mt-6">
          {/* Left Navigation Arrow */}
          <button
            onClick={handlePrev}
            aria-label="Previous video"
            className="absolute left-1 xs:left-3 sm:left-4 md:-left-4 lg:-left-8 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-orange-500 hover:bg-orange-600 border border-orange-500 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 pointer-events-none" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            onClick={handleNext}
            aria-label="Next video"
            className="absolute right-1 xs:right-3 sm:right-4 md:-right-4 lg:-right-8 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-orange-500 hover:bg-orange-600 border border-orange-500 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 pointer-events-none" />
          </button>

          {/* 3D Stacked Cards Parent Container */}
          <div 
            className="relative w-full h-[760px] xs:h-[750px] sm:h-[780px] md:h-[820px] lg:h-[850px] xl:h-[860px] flex items-center justify-center overflow-visible"
            onTouchStart={handleTouchStartX}
            onTouchEnd={handleTouchEndX}
          >
            {TESTIMONIALS.map((item, index) => {
              const rel = getRelativeOffset(index);
              const isActive = rel === 0;
              const zIndex = isActive ? 30 : 10;
              const scale = isActive ? 1 : 0.82;
              const opacity = isActive ? 1 : 0.35;

              const xOffset = rel === 0 
                ? "0%" 
                : rel === -1 
                ? (isMobile ? "-22%" : "-35%") 
                : (isMobile ? "22%" : "35%");
              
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
                  onClick={() => {
                    if (!isActive) {
                      setActiveIndex(index);
                    }
                  }}
                  className={`absolute w-[265px] xs:w-[290px] sm:w-[325px] md:w-[340px] lg:w-[360px] top-1/2 -translate-y-1/2 transition-shadow cursor-pointer ${
                    isActive ? "shadow-xl border-orange-200/25" : "shadow-md hover:scale-[0.84] active:scale-95 duration-300"
                  }`}
                >
                  <VideoCard item={item} />
                </motion.div>
              );
            })}
          </div>
        </div>



      </div>
    </section>
  );
}
