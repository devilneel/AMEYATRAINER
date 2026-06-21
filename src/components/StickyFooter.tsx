import React, { useState, useEffect } from "react";
import { Clock, Calendar, ArrowRight } from "lucide-react";

interface StickyFooterProps {
  hasProfile: boolean;
}

export default function StickyFooter({ hasProfile }: StickyFooterProps) {
  // 10 minutes countdown (600 seconds)
  const [timeLeft, setTimeLeft] = useState<number>(600);
  const [isVisible, setIsVisible] = useState<boolean>(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 600; // Reset countdown for simulation to maintain infinite high-conversion urgency
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    
    const formattedMins = mins < 10 ? `0${mins}` : mins;
    const formattedSecs = secs < 10 ? `0${secs}` : secs;

    return {
      minutes: formattedMins,
      seconds: formattedSecs
    };
  };

  const handleScrollToCTA = () => {
    if (hasProfile) {
      // User already completed assessment, scroll to calendar booking
      const bookingEl = document.getElementById("booking-section");
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else {
      // User hasn't finished, scroll to top or the Assessment Quiz
      const quizEl = document.getElementById("btn-quiz-next") || document.getElementById("range-height");
      if (quizEl) {
        quizEl.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  const timeObject = formatTime(timeLeft);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-3 sm:px-6 pointer-events-none bg-gradient-to-t from-slate-900/10 to-transparent">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border-t-4 border-brand-green-600 shadow-[0_-10px_30px_rgba(0,0,0,0.12)] p-4 flex flex-col sm:flex-row items-center justify-between gap-4 pointer-events-auto transition-transform duration-300">
        
        {/* Countdown details */}
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="w-10 h-10 rounded-full bg-emerald-50 text-brand-green-600 flex items-center justify-center animate-pulse shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-gray-400 text-[11px] uppercase font-extrabold tracking-wider leading-none">
              Special Offer Will Expire in
            </span>
            <div className="text-gray-800 text-sm sm:text-base font-semibold mt-1">
              <span className="font-mono text-brand-green-600 font-extrabold text-base">
                {timeObject.minutes}
              </span>{" "}
              Minutes{" "}
              <span className="font-mono text-brand-green-600 font-extrabold text-base">
                {timeObject.seconds}
              </span>{" "}
              Seconds
            </div>
          </div>
        </div>

        {/* Call to action element */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={handleScrollToCTA}
            id="btn-sticky-book-consultation"
            className="w-full sm:w-auto bg-brand-green-600 hover:bg-brand-green-700 hover:scale-[1.02] active:scale-[0.98] text-white font-display font-extrabold px-6 py-3 rounded-xl transition shadow-[0_4px_14px_rgba(5,150,105,0.2)] flex items-center justify-center gap-2 text-xs sm:text-sm cursor-pointer"
          >
            <span>Book Your Consultation Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
