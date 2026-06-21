import React from "react";
import { motion } from "motion/react";
import { Sparkles, Star, Users } from "lucide-react";

interface TestimonialItem {
  text: string;
  image: string;
  name: string;
  role: string;
}

const testimonialsLeft: TestimonialItem[] = [
  {
    text: "Fitelo helped me reverse my PCOS and shed 15 kgs completely naturally with regular home-cooked food. I never felt restricted or starved.",
    name: "Anjali Mehta",
    role: "Software Engineer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    text: "I was highly skeptical about a diet that promised thyroid wellness without pills. But within 3 months, my TSH levels normalized and I felt lighter.",
    name: "Roshni Sen",
    role: "School Teacher",
    image: "https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    text: "Saving 600 calories a day was incredibly easy with their smart swap recommendations. I still eat my favorite foods but just prepared better!",
    name: "Vikram Malhotra",
    role: "Corporate Executive",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

const testimonialsRight: TestimonialItem[] = [
  {
    text: "As a busy mother of two, finding time to cook separate meals was impossible. Fitelo accommodated my family routine perfectly.",
    name: "Pooja Hegde",
    role: "Active Homemaker",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    text: "My digestion has improved, my energy levels are back, and I sleep much deeper. Shedding 10Kg was just an amazing byproduct.",
    name: "Amit Patel",
    role: "Financial Advisor",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    text: "The metabolic health diagnostic was a revelation. It finally showed me why standard generic workout and diet routines always failed.",
    name: "Sanya Roy",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

const testimonialsCenter: TestimonialItem[] = [
  {
    text: "Fitelo didn't put me on a boring salad diet. I had my favorite idlis and simple wheat parathas while correcting my blood sugar, losing 12 kg!",
    name: "Siddharth Rao",
    role: "Tech Lead",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    text: "Being a vegetarian, meeting protein macros was my bottleneck. Fitelo solved it with customized paneer, chickpea swaps, and high energy.",
    name: "Meera Deshmukh",
    role: "Research Scientist",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    text: "No intense gym sessions required. Just daily walking combined with their home food guidance reversed my metabolic slowdown completely.",
    name: "Rajesh Bhatia",
    role: "Retired Bank Manager",
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: TestimonialItem[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 15,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <div 
                  className="p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150/70 bg-[#fafafa]/90 shadow-sm hover:border-brand-green-200/60 transition-colors animate-pulse-subtle" 
                  key={`${index}-${i}`}
                >
                  <p className="text-gray-600 text-xs sm:text-sm font-semibold leading-relaxed">
                    "{text}"
                  </p>
                  <div className="flex items-center gap-2 mt-3 sm:mt-4">
                    <img
                      width={36}
                      height={36}
                      src={image}
                      alt={name}
                      className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover border border-slate-100 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex flex-col min-w-0">
                      <div className="font-display font-black text-gray-900 text-xs sm:text-sm leading-tight truncate">{name}</div>
                      <div className="text-[10px] sm:text-xs text-gray-400 font-bold tracking-tight truncate">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};

export default function AnimatedTestimonialsMarquee() {
  return (
    <section className="w-full bg-white py-20 relative overflow-hidden">

      <div className="relative z-10 space-y-16">
        
        {/* Centered top header & intro copywriting */}
        <div className="text-center max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-orange-50 text-orange-600 text-xs font-black rounded-full uppercase tracking-wider border border-orange-200/50">
            <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
            Community Whispers
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Loved by Millions. <span className="text-orange-500">Driven by Results.</span>
          </h2>
          <p className="text-slate-500 font-semibold text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
            See how everyday people reversed medical symptoms, optimized metabolic rate, and made peace with food. We believe weight loss is just a byproduct of a recovered system.
          </p>

          {/* Metric cards container placed beautifully side-by-side underneath */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <div className="flex items-center gap-3 bg-[#fcfcfc] p-3.5 rounded-xl border border-slate-150 shadow-sm w-full sm:w-auto sm:min-w-[240px] text-left">
              <div className="w-10 h-10 rounded-full bg-brand-green-50 flex items-center justify-center text-brand-green-700 shrink-0">
                <Star className="w-5 h-5 fill-current" />
              </div>
              <div>
                <div className="font-display font-black text-gray-950 text-sm">4.9 / 5 Average</div>
                <div className="text-[10px] sm:text-xs text-gray-500 font-semibold">Over 12,000 Verified Reviews</div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-[#fcfcfc] p-3.5 rounded-xl border border-slate-150 shadow-sm w-full sm:w-auto sm:min-w-[240px] text-left">
              <div className="w-10 h-10 rounded-full bg-brand-green-100 flex items-center justify-center text-brand-green-750 shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-black text-gray-950 text-sm">2 Lakh+ Lives Changed</div>
                <div className="text-[10px] sm:text-xs text-gray-500 font-semibold">Across India & Global locations</div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Scrolling Testimonials deck canvas - Frameless and Edge-to-Edge */}
        <div className="relative h-[550px] overflow-hidden w-full max-w-[100vw] px-2 sm:px-8 md:px-12">
          
          {/* Fading absolute masks blending into pure white */}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#ffffff] via-[#ffffff]/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#ffffff] via-[#ffffff]/80 to-transparent z-10 pointer-events-none" />

          {/* Marquee columns container (2 columns on mobile/tablet, 3 columns on large screens) */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 h-full">
            {/* Column 1 */}
            <TestimonialsColumn 
              testimonials={testimonialsLeft} 
              duration={18} 
              className="h-full overflow-hidden" 
            />
            {/* Column 2 */}
            <TestimonialsColumn 
              testimonials={testimonialsRight} 
              duration={24} 
              className="h-full overflow-hidden" 
            />
            {/* Column 3 - visible only on lg screens */}
            <TestimonialsColumn 
              testimonials={testimonialsCenter} 
              duration={20} 
              className="hidden lg:block h-full overflow-hidden" 
            />
          </div>

        </div>

      </div>
    </section>
  );
}
