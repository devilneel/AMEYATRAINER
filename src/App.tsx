import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  Sparkles, ShieldCheck, Heart, Users, Star, Award, ChevronDown, Check, HelpCircle, ArrowLeft, Menu, X, Lock
} from "lucide-react";
import { UserProfile } from "./types";
import AssessmentQuiz from "./components/AssessmentQuiz";
import Testimonials from "./components/Testimonials";
import ReportDashboard from "./components/ReportDashboard";
import StickyFooter from "./components/StickyFooter";
import RightPlanSection from "./components/RightPlanSection";
import AnimatedTestimonialsMarquee from "./components/AnimatedTestimonialsMarquee";
import ScrollingStackingTestimonials from "./components/ScrollingStackingTestimonials";
import { InfiniteRibbon } from "./components/InfiniteRibbon";
import WhyChooseFitelo from "./components/WhyChooseFitelo";
import ContactForm from "./components/ContactForm";
import VerifiedSuccessMetrics from "./components/VerifiedSuccessMetrics";
import DesiWeightLossFormula from "./components/DesiWeightLossFormula";
import HelpWidget from "./components/HelpWidget";
import TrainerProfile from "./components/TrainerProfile";
import VideoTestimonials from "./components/VideoTestimonials";
import ProgressTimeline from "./components/ProgressTimeline";
import FastActionBonuses from "./components/FastActionBonuses";
import WhoIsThisFor from "./components/WhoIsThisFor";
// @ts-ignore
import transformGuideImage from "./components/fe3e966b-fe67-4f03-9cc9-70b4dd29ff78.png";
// @ts-ignore
import ameyaLogo from "./components/11.png";


function WeightLossCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrameId: number;
    const end = 2000;
    const duration = 1600; // 1.6 seconds smooth count-up
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // easeOutQuad curve
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * end);
      
      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider bg-orange-50 border border-orange-100/70 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full shrink-0 select-none shadow-sm hover:scale-[1.02] transition-transform duration-250">
      <Users className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-orange-600 shrink-0" />
      <span>
        <span className="text-orange-600 font-extrabold tracking-tight">{count.toLocaleString()}+</span>
        <span className="hidden sm:inline"> Successful Journeys</span>
        <span className="sm:hidden"> Journeys</span>
      </span>
    </div>
  );
}


export default function App() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, hash: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetEl = document.querySelector(hash);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (hash === "#assessment-section") {
      window.scrollTo({ top: 350, behavior: "smooth" });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const { scrollY } = useScroll();

  // Gentle, high-fidelity offset translation ranges for smooth parallax layered depth
  const yBlob1 = useTransform(scrollY, [0, 1500], [0, -100]);
  const yBlob2 = useTransform(scrollY, [200, 2500], [50, -135]);
  const yBlob3 = useTransform(scrollY, [600, 3500], [-30, -150]);
  const yBlob4 = useTransform(scrollY, [1200, 4500], [30, -170]);
  const yBlob5 = useTransform(scrollY, [1800, 6000], [-40, -190]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setScrollProgress((window.scrollY / scrollHeight) * 100);
      }
      // Show back to top if we have scrolled past a threshold (approx 450px)
      if (window.scrollY > 450) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  const handleAssessmentComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    // Smoothly scroll window to top for dashboard review
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleResetProfile = () => {
    setUserProfile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const faqData = [
    {
      q: "Do I need to buy expensive, exotic organic grocery lists?",
      a: "Absolutely not! Fitelo is built 100% on simple, regular, local home-cooked dishes (e.g. roti, paneer, idli, rice, dal). Our core philosophy lies in making smart swaps and controlling portions rather than restrictive diets."
    },
    {
      q: "How is this program different from hiring a local face-to-face gym trainer?",
      a: "A standard gym trainer focuses almost entirely on the 60 minutes you spend on the gym floor and often pushes high-margin supplements or fat burners. Fitelo works with you for the other 23 hours of the day. We tackle your metabolism, continuous daily habits, stress levels, hormones (PCOS/Thyroid), and custom home-cooked dietary swaps without needing heavy weightlifting."
    },
    {
      q: "My gym trainer insists on 2 hours of daily workouts. Do I need to exercise that much here?",
      a: "Not at all! 80% of sustainable fat loss and body composition shifts happen in the kitchen and through active lifestyle adjustments (hormonal repair + NEAT). We only recommend basic, high-utility walk targets and simple home-friendly movement guides. No expensive gym memberships or energy exhaustion required."
    },
    {
      q: "Can I follow this if a typical high-protein/low-carb gym diet gave me brain fog in the past?",
      a: "Yes! Most generic gym plans starve your body of key carbohydrates to force short-term weight loss, resulting in mood swings, hair loss, and mental exhaustion. We balance your lifestyle with nutritious local rotis, complex carbs, and native fats so your vitality and focus stay peaked while fat is steadily burned."
    },
    {
      q: "Will you push performance supplements, pills, or protein powders like gym coaches do?",
      a: "Absolutely never. We do not sell, endorse, or promote any supplements, pills, teas, or powders. Our plans rely purely on standard, authentic ingredients already present in your kitchen cabinet."
    },
    {
      q: "How does Fitelo manage conditions like PCOS and Thyroid problems?",
      a: "Our clinical nutritionists target the root hormonal imbalances. By configuring custom diet low-glycemic foods, increasing specific healthy fats, and tracking glycemic indexes, we stabilize TSH and insulin naturally."
    },
    {
      q: "Can I eat white rice or potato while following the program?",
      a: "Yes! Restricting your favorite foods leads to binge habits. We guide you on food timing and portion calibration so you can sustainably enjoy rice or potatoes without compromising your fat oxidation metrics."
    },
    {
      q: "How does the Offline Metabolic counseling feature work?",
      a: "Our local companion utilizes an offline, privacy-first diagnostic knowledge base. It instantly analyzes your unique metabolic variables from your assessment to supply personalized home meal setups, smart ingredient swaps, and healthy behavioral counsel without passing any data to external remote systems."
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 selection:bg-brand-green-100 selection:text-brand-green-700 overflow-x-clip">
      
      {/* Scroll Progress Bar at the Top */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-brand-green-600 via-emerald-500 to-teal-400 z-[9999] transition-all duration-75 ease-out" 
        style={{ width: `${scrollProgress}%` }}
      />
      
      {/* Floating Modern Navigation Menu is removed, fully integrated below inside premium header */}
      
      {/* Announcement Bar */}
      <div 
        id="announcement-bar"
        className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 text-white text-center py-2 sm:py-2.5 px-4 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-1.5 sm:gap-2 shadow-sm select-none"
      >
        <span>💥 Book Now & Get upto 30% Off on Fitelo Diet Plans! 💥</span>
      </div>
      
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 select-none overflow-visible h-12 sm:h-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-center relative">
          <div 
            onClick={handleResetProfile}
            id="header-logo-home"
            className="absolute top-1/2 -translate-y-1/2 flex items-center cursor-pointer hover:opacity-85 active:scale-[0.98] transition-all select-none z-10"
            title="Return to Homepage"
          >
            <img 
              src={ameyaLogo} 
              alt="Ameya Logo" 
              className="h-22 xs:h-26 sm:h-30 md:h-32 lg:h-36 w-auto object-contain transition-transform duration-300 drop-shadow-sm" 
              referrerPolicy="no-referrer" 
            />
          </div>
        </div>
      </header>

      {/* Main Container Layout */}
      <main className="w-full flex flex-col">
        {userProfile ? (
          /* DISPLAY THE ENTIRE METABOLIC REPORT DASHBOARD */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            <ReportDashboard profile={userProfile} onReset={handleResetProfile} />
          </div>
        ) : (
          /* LANDING PAGE + INTERACTIVE METABOLIC ASSESSMENT QUIZ FOLD */
          <div className="w-full flex flex-col">
            
            {/* BRAND VALUE INTRO SUMMARY (Top highlight section, seamless, gorgeous, animated, 2x2 grid, huge borderless image) */}
            <motion.section 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative overflow-hidden w-full bg-white pt-4 pb-2 text-center space-y-4 select-none"
            >
              {/* Subtle Parallax Background Shapes */}
              <motion.div 
                style={{ y: yBlob1 }} 
                className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-emerald-105/30 blur-3xl pointer-events-none -z-10" 
              />
              <motion.div 
                style={{ y: yBlob2 }} 
                className="absolute top-1/2 -right-16 w-80 h-80 rounded-full bg-orange-105/20 blur-3xl pointer-events-none -z-10" 
              />
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
                
                {/* Badge and seamless header */}
                <div className="space-y-2">
                  <motion.div 
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    transition={{ repeat: Infinity, repeatType: "reverse", duration: 2 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50 text-orange-600 text-xs font-bold rounded-full uppercase tracking-wider border border-orange-100"
                  >
                    <Heart className="w-3.5 h-3.5 text-orange-500 fill-orange-200 animate-pulse" />
                    <span>Real Results. Sustainable Weight Loss.</span>
                  </motion.div>
                  <h2 className="font-display text-xl xs:text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.15] max-w-4xl mx-auto">
                    Helping individuals transform their health through <span className="text-orange-500 relative">personalized nutrition and fitness guidance.</span>
                  </h2>
                </div>

                {/* Extremely prominent borderless, frameless central illustration image */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="flex justify-center overflow-hidden py-1"
                >
                  <img 
                    src={transformGuideImage}
                    alt="Real Results Sustainable Weight Loss Illustration" 
                    className="max-w-full h-auto object-contain border-0 outline-none select-none bg-transparent shadow-none"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

                {/* Styled global font injection and dark sleek display cards replacing the previous 2x2 section */}
                <style>{`
                  @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,305;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
              
                  * {
                      font-family: 'Poppins', sans-serif;
                  }
                `}</style>


                {/* Pill capsule: Overlapping avatars trust indicator (Image 2) */}
                <div className="flex justify-center mt-5 mb-3 select-none">
                    <div className="inline-flex items-center gap-3 bg-white border border-slate-250/90 px-4 py-2 rounded-full shadow-lg shadow-slate-100/50">
                        <div className="flex -space-x-2.5">
                            <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=80&h=80&fit=crop" alt="" referrerPolicy="no-referrer" className="w-7 h-7 rounded-full border border-white object-cover" />
                             <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=80&h=80&fit=crop" alt="" referrerPolicy="no-referrer" className="w-7 h-7 rounded-full border border-white object-cover" />
                             <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=80&h=80&fit=crop" alt="" referrerPolicy="no-referrer" className="w-7 h-7 rounded-full border border-white object-cover" />
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-slate-800 tracking-tight">
                            Trusted by 10,000+ people
                        </span>
                    </div>
                </div>

                {/* Blockquote footer citation with modern typography */}
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-slate-500 font-display text-[10px] xs:text-xs sm:text-lg font-bold tracking-tight italic max-w-2xl mx-auto pt-4"
                >
                  "Your fitness journey should fit your life — not the other way around."
                </motion.p>

              </div>
            </motion.section>

            {/* Row of Trust Signals */}
            <div className="w-full bg-slate-50/80 border-y border-slate-100 py-3.5 sm:py-4 select-none">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 items-center">
                  
                  {/* Trust Signal 1 */}
                  <div className="flex flex-row items-center gap-3 justify-start sm:justify-center md:justify-start">
                    <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-brand-green-600 shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="text-xs sm:text-sm font-black text-slate-800 tracking-tight leading-none">
                        ISO 9001 Certified Coaching
                      </div>
                      <div className="text-[10px] sm:text-xs font-semibold text-slate-500 leading-none mt-1">
                        Worldwide quality industry standard
                      </div>
                    </div>
                  </div>

                  {/* Trust Signal 2 */}
                  <div className="flex flex-row items-center gap-3 justify-start sm:justify-center md:justify-start">
                    <div className="w-9 h-9 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                      <Lock className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <div className="text-xs sm:text-sm font-black text-slate-800 tracking-tight leading-none">
                        100% Secure & Private
                      </div>
                      <div className="text-[10px] sm:text-xs font-semibold text-slate-500 leading-none mt-1">
                        Bank-level data protection & privacy
                      </div>
                    </div>
                  </div>

                  {/* Trust Signal 3 */}
                  <div className="flex flex-row items-center gap-3 justify-start sm:justify-center md:justify-start">
                    <div className="w-9 h-9 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <div className="text-xs sm:text-sm font-black text-slate-800 tracking-tight leading-none">
                        Expert Verified Plans
                      </div>
                      <div className="text-[10px] sm:text-xs font-semibold text-slate-500 leading-none mt-1">
                        Designed by senior nutrition scientists
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
            
            {/* WHO IS THIS FOR SECTION */}
            <WhoIsThisFor />

            {/* PROGRESS TIMELINE SECTION */}
            <ProgressTimeline />
            
            {/* INTERACTIVE TRANSFORMATIONS CARDS (BEFORE / AFTER COMPARISON TOOL) */}
            <motion.div
              id="testimonials"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative overflow-hidden w-full bg-white"
            >
              {/* Subtle Parallax Background Shapes */}
              <motion.div 
                style={{ y: yBlob5 }} 
                className="absolute top-24 left-12 w-80 h-80 rounded-full bg-emerald-100/10 blur-3xl pointer-events-none -z-10" 
              />
              <motion.div 
                style={{ y: yBlob2 }} 
                className="absolute bottom-16 right-16 w-72 h-72 rounded-full bg-orange-100/10 blur-3xl pointer-events-none -z-10" 
              />
              <div className="relative z-10 w-full">
                <Testimonials />
              </div>
            </motion.div>

            {/* HERO & ASSESSMENT QUIZ FOLD */}
            <motion.section 
              id="assessment-section"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative overflow-hidden w-full py-6 sm:py-10 bg-white"
            >
              {/* Subtle Parallax Background Shapes */}
              <motion.div 
                style={{ y: yBlob3 }} 
                className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-emerald-105/15 blur-3xl pointer-events-none -z-10" 
              />
              <motion.div 
                style={{ y: yBlob4 }} 
                className="absolute -top-12 right-12 w-64 h-64 rounded-full bg-orange-105/15 blur-3xl pointer-events-none -z-10" 
              />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
                
                {/* Centered Heading */}
                <h1 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-gray-950 tracking-tight leading-[1.1] sm:leading-[1.05] max-w-3xl mx-auto">
                  Identify the <span className="text-brand-green-600 relative">Root Cause</span> of Weight gain in 2 mins.
                </h1>

                {/* Centered AssessmentQuiz Container */}
                <div className="w-full flex justify-center">
                  <div className="w-full max-w-4xl sm:max-w-5xl">
                    <AssessmentQuiz onComplete={handleAssessmentComplete} />
                  </div>
                </div>

              </div>
            </motion.section>

            {/* HIGH CONVERTING DIET STRUGGLE SECTION WITH CUSTOM GENERATED ALIGNED IMAGE */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative overflow-hidden w-full bg-white"
            >
              {/* Subtle Parallax Background Shapes */}
              <motion.div 
                style={{ y: yBlob3 }} 
                className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-emerald-100/10 blur-3xl pointer-events-none -z-10" 
              />
              <div className="relative z-10 w-full">
                <RightPlanSection />
              </div>
            </motion.div>

            {/* INFINITE RIBBON ADVERTISING CORE LIFE VALUE DELIVERABLES */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <InfiniteRibbon duration={35} repeat={5}>
                <span className="flex items-center gap-2">⭐ Over 2 Lakh+ Indian Transformations</span>
                <span className="flex items-center gap-2">🔥 No Keto or Extreme Starvation Swapping</span>
                <span className="flex items-center gap-2">💬 Free 15-Min Certified Counselling</span>
                <span className="flex items-center gap-2">📈 Reverse PCOS, Thyroid, & Fatty Liver Naturally</span>
                <span className="flex items-center gap-2">🥑 100% Home Cooked Food Alternatives</span>
              </InfiniteRibbon>
            </motion.div>

            {/* 3-STEP DESI WEIGHT LOSS FORMULA SECTION */}
            <motion.div
              id="desi-way-formula"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative overflow-hidden w-full bg-white"
            >
              {/* Subtle Parallax Background Shapes */}
              <motion.div 
                style={{ y: yBlob4 }} 
                className="absolute top-24 right-12 w-80 h-80 rounded-full bg-orange-100/10 blur-3xl pointer-events-none -z-10" 
              />
              <div className="relative z-10 w-full">
                <DesiWeightLossFormula />
              </div>
            </motion.div>

            {/* SCROLLING STACKING TESTIMONIALS (Empowering Your Wellness Journey) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <ScrollingStackingTestimonials />
            </motion.div>

            {/* LIMITED OFFER FAST ACTION BONUSES SECTION */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10 w-full"
            >
              <FastActionBonuses />
            </motion.div>

            {/* VIDEO TESTIMONIALS SLIDER SECTION (WATCH REEL PROGRESS) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-20 w-full"
            >
              <VideoTestimonials />
            </motion.div>

            {/* MARQUEE ROLLING WALL OF TESTIMONIALS (Community Whispers) */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <AnimatedTestimonialsMarquee />
            </motion.div>

            {/* CERTIFIED LEAD COACH PERSONAL TRAINER PROFILE (PROFILE SECTION) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10 w-full"
            >
              <TrainerProfile />
            </motion.div>

            {/* WHY CHOOSE FITELO COMPARISON TABLE SECTION (Better results. Guaranteed) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative overflow-hidden w-full bg-white"
            >
              {/* Subtle Parallax Background Shapes */}
              <motion.div 
                style={{ y: yBlob2 }} 
                className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-emerald-100/10 blur-3xl pointer-events-none -z-10" 
              />
              <div className="relative z-10 w-full">
                <WhyChooseFitelo />
              </div>
            </motion.div>

            {/* FREQUENTLY ASKED QUESTIONS (FAQ) */}
            <motion.section 
              id="faqs"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative overflow-hidden w-full bg-white py-8"
            >
              {/* Subtle Parallax Background Shapes */}
              <motion.div 
                style={{ y: yBlob5 }} 
                className="absolute top-1/3 -left-20 w-96 h-96 rounded-full bg-emerald-100/15 blur-3xl pointer-events-none -z-10" 
              />
              <motion.div 
                style={{ y: yBlob1 }} 
                className="absolute bottom-12 -right-16 w-80 h-80 rounded-full bg-teal-100/10 blur-3xl pointer-events-none -z-10" 
              />
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-6 space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-orange-50 text-orange-600 text-xs font-black rounded-full uppercase tracking-wider border border-orange-200/50">
                    <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
                    Common Queries
                  </span>
                  <h3 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                    Frequently <span className="text-orange-500 font-black">Asked Questions</span>
                  </h3>
                  <p className="text-slate-500 font-semibold text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
                    Get instant details about how Fitelo operates and how we help you achieve your goals.
                  </p>
                </div>

                <div className="space-y-3">
                  {faqData.map((faq, fIdx) => (
                    <div key={fIdx} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm">
                      <button
                        onClick={() => toggleFaq(fIdx)}
                        id={`btn-toggle-faq-${fIdx}`}
                        className="w-full text-left p-4 sm:p-5 flex justify-between items-center gap-4 text-slate-900 hover:bg-slate-50 transition cursor-pointer"
                      >
                        <span className="font-bold text-xs sm:text-sm">{faq.q}</span>
                        <ChevronDown className={`w-4 s-shrink-0 text-gray-400 transition-transform duration-300 ${activeFaq === fIdx ? "rotate-180" : ""}`} />
                      </button>
                      {activeFaq === fIdx && (
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-500 leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>

            {/* CONTACT FORM */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <ContactForm />
            </motion.div>

          </div>
        )}
      </main>

      {/* Footer copyright */}
      <footer className="bg-orange-600 text-white py-12 px-4 mt-6 text-center pb-28 sm:pb-24">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center justify-center">
            <img 
              src={ameyaLogo} 
              alt="Ameya Logo" 
              className="h-18 sm:h-24 md:h-28 w-auto object-contain brightness-0 invert" 
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-xs text-orange-100 max-w-lg mx-auto leading-relaxed">
            © 2026 Ameya Wellness. Rebuilt landing fold & BMI diagnostic roadmap engine. All therapeutic & fitness plans are designed & certified by Coach Ameya Namjoshi.
          </p>
        </div>
      </footer>

      {/* Floating high-converting call to action bottom footer */}
      <StickyFooter hasProfile={userProfile !== null} />

      {/* Floating Sparkly Help FAQ Chat Widget */}
      <HelpWidget />

    </div>
  );
}
