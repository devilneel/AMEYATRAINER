import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, Shield, UserCheck, Calendar, Clock, MessageSquare, ArrowRight, ArrowLeft,
  RotateCcw, Flame, CheckCircle, Smartphone, AlertCircle, Info, Send, Bot, User 
} from "lucide-react";
import { UserProfile, ChatMessage, MealPlanItem } from "../types";

interface ReportDashboardProps {
  profile: UserProfile;
  onReset: () => void;
}

// Sample custom swap database
const MOCK_SWAPS: Record<string, MealPlanItem[]> = {
  Vegetarian: [
    { id: "v1", mealType: "Breakfast", original: "Butter Aloo Paratha with Sweet Tea (490 kcal)", swap: "Fitelo Oats & Paneer Chilla with Mint Raita (260 kcal)", caloriesSaved: 230, reason: "Swapping refined flour with beta-glucan rich oats and whey protein, stabilizing insulin." },
    { id: "v2", mealType: "Mid-Morning", original: "Digestive Biscuits with Milk Chai (210 kcal)", swap: "Coconut Water & Handful of Roasted Makhana (90 kcal)", caloriesSaved: 120, reason: "Replaces processed sugars with potassium-rich coconut water and high-satiety lotus seed fibers." },
    { id: "v3", mealType: "Lunch", original: "2 White Rice Plates with Butter Paneer (680 kcal)", swap: "1 bowl Foxtail Millet Khichdi with Mixed Veggies (340 kcal)", caloriesSaved: 340, reason: "Reduces glycemic load massively. Slow digestible carbohydrates sustain glucose release." },
    { id: "v4", mealType: "Evening Snack", original: "Deep Fried Samosa with Sweet Tamarind Dip (320 kcal)", swap: "Baked Beetroot Hummus with Cucumber Sticks (110 kcal)", caloriesSaved: 210, reason: "Avoids trans-fats. Beetroot provides nitrates that optimize vasodilation and muscle recovery." },
    { id: "v5", mealType: "Dinner", original: "4 Wheat Rotis with Potato Sabzi (510 kcal)", swap: "Sautéed Tofu / Paneer Skewers with Stir-Fry Brocolli (280 kcal)", caloriesSaved: 230, reason: "Shifts macros to lean proteins for midnight growth hormone surge, minimizing fat storage." }
  ],
  "Non-Vegetarian": [
    { id: "n1", mealType: "Breakfast", original: "Fried Egg Sandwich with Mayonnaise (460 kcal)", swap: "3 Egg White Scramble with Spinach & Whole-wheat Toast (210 kcal)", caloriesSaved: 250, reason: "Cuts out dense saturated fats from margarine, boosting lean protein ratios for muscle repair." },
    { id: "n2", mealType: "Mid-Morning", original: "Crisp Potato Chips or Salted Cashews (280 kcal)", swap: "Spiced Green Apple Slices with 1 tsp Peanut Butter (130 kcal)", caloriesSaved: 150, reason: "Provides healthy monounsaturated fatty acids paired with digestive apple fibers." },
    { id: "n3", mealType: "Lunch", original: "Chicken Biryani with Gravy & Potato (720 kcal)", swap: "Grilled Lemon Chicken Breast with Quinoa & Steamed beans (390 kcal)", caloriesSaved: 330, reason: "Eliminates heavy oils and refined carbs, retaining amino density to keep metabolic rates high." },
    { id: "n4", mealType: "Evening Snack", original: "Cream bakery puff or Butter biscuit (240 kcal)", swap: "Roasted Chana & Hydrating Mint Infused Water (80 kcal)", caloriesSaved: 160, reason: "A dry low-fat legume swap that provides sustained energy without spiking cortisol." },
    { id: "n5", mealType: "Dinner", original: "Deep-fried Fish Cutlet with Flatbread (590 kcal)", swap: "Herb Crusted Baked Salmon or Paneer with Greek Salad (310 kcal)", caloriesSaved: 280, reason: "Rich in vital omega-3 fatty acids that control cellular level inflammation and PCOD parameters." }
  ]
};

export default function ReportDashboard({ profile, onReset }: ReportDashboardProps) {
  // Calendar scheduling states
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [bookingConfirmed, setBookingConfirmed] = useState<boolean>(false);
  
  // Custom Swapper controls
  const dietPrefKey = (profile.dietaryPreference === "Vegetarian" || profile.dietaryPreference === "Vegan") ? "Vegetarian" : "Non-Vegetarian";
  const [activeSwaps, setActiveSwaps] = useState<MealPlanItem[]>([]);
  const [swappedIds, setSwappedIds] = useState<string[]>([]);

  // AI chat states
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState<string>("");
  const [chatLoading, setChatLoading] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialize Swaps
  useEffect(() => {
    setActiveSwaps(MOCK_SWAPS[dietPrefKey] || MOCK_SWAPS.Vegetarian);
  }, [dietPrefKey]);

  // Initial welcome message from Coach Nutritionist
  useEffect(() => {
    setChatMessages([
      {
        id: "m-welcome",
        role: "assistant",
        content: `Hi **${profile.name}**! 👋 I am your dedicated Fitelo Metabolic Wellness Coach. 

Based on your metabolic diagnosis:
* Your estimated **BMI is ${profile.bmi}** which falls in the **${profile.bmiCategory}** range.
* To safely drop from **${profile.currentWeight}kg** to your target **${profile.targetWeight}kg** we are aiming for a sustainable daily plan of **${profile.dailyCaloricTarget} kcal** (incorporating a safe caloric deficit).
* I also noticed you identified **${profile.obstacles.join(", ") || "metabolic repair"}** as key lifestyle factors.

Since we never believe in starvation or counting green leaves, we recommend healthy food swaps! Ask me how you can replace any of your favorite everyday meals with low-calorie substitutes, or how we manage ${profile.goal}! What would you like to discuss?`
      }
    ]);
  }, [profile]);

  // Handle Autoscroll for chat messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  // Trigger swap interaction
  const handleToggleSwap = (id: string) => {
    if (swappedIds.includes(id)) {
      setSwappedIds(swappedIds.filter(x => x !== id));
    } else {
      setSwappedIds([...swappedIds, id]);
    }
  };

  // Quick prompt triggers
  const sendQuickPrompt = (p: string) => {
    setUserInput(p);
  };

  // Submit chat message to offline diagnostic knowledge base helper
  const handleSendChatMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!userInput.trim() || chatLoading) return;

    const userMsg: ChatMessage = {
      id: `m-usr-${Date.now()}`,
      role: "user",
      content: userInput
    };

    setChatMessages(prev => [...prev, userMsg]);
    const promptToSend = userInput;
    setUserInput("");
    setChatLoading(true);

    // Simulate instant secure processing from offline system
    setTimeout(() => {
      const lowerQuery = promptToSend.toLowerCase();
      let responseText = "";

      if (lowerQuery.includes("craving") || lowerQuery.includes("crave") || lowerQuery.includes("sweet") || lowerQuery.includes("hunger")) {
        responseText = `🍫 **Managing Cravings Sustainably (Your Profile: ${profile.dietaryPreference || "Flexible"} Preferences)**\n\nUnexpected cravings usually surface due to minor cellular mineral deficits or prolonged empty gaps between main meals. As someone with a target goal of **${profile.goal}**, here are key, healthy culinary tips:\n\n* **Desi Craving Swap:** Keep roasted makhana, dynamic peanut chat, or steamed paneer blocks handy.\n* **Warm Tea Heuristics:** Sip a small cup of organic warm cinnamon water; cinnamon naturally balances glucose dips.\n* **Mindful Portions:** Never starve yourself during regular lunch! Enjoying proper traditional home items keeps your leptin levels high and eliminates evening hunger spikes.`;
      } else if (lowerQuery.includes("rice") || lowerQuery.includes("swap") || lowerQuery.includes("lunch") || lowerQuery.includes("roti") || lowerQuery.includes("grain")) {
        responseText = `🍚 **White Rice Swap Calibration**\n\nYou absolute do NOT need to cut off rice or favorite rotis! To optimize your **current weight of ${profile.currentWeight} kg** towards your target of **${profile.targetWeight} kg**:\n\n* **The Golden Swap Ratio:** Combine your serving with double the organic green vegetables/cucumber salad and a hearty bowl of clean dal or paneer.\n* **Local Alternatives:** If you wish to try alternatives, traditional daliya (broken wheat), unpolished brown rice, or native millets (jowar/bajra) are fabulous options that digest slowly, preventing abdominal fat accumulation.\n* **Preferred Diet Style:** Since you enjoy a **${profile.dietaryPreference}** lifestyle, our customized blueprint seamlessly fits whatever you cook at home.`;
      } else if (lowerQuery.includes("thyroid") || lowerQuery.includes("pcos") || lowerQuery.includes("pcod") || lowerQuery.includes("hormone") || lowerQuery.includes("hormonal") || lowerQuery.includes("tsh")) {
        responseText = `🩺 **Addressing Hormonal Resistance (TSH / PCOS support)**\n\nYour profile indicates a proactive effort to protect your biological vitals. Working with conditions like PCOS or thyroid dysfunction is standard at Fitelo:\n\n* **Low-Glycemic Index eating:** Avoid high-fructose juices or quick pastries. Prioritize local protein, complex carbohydrates (like oats or unrefined flour), and wholesome native fats (ghee/coconut oils) to keep insulin responsive.\n* **Rest Cycles:** Stabilize your circadian sleep pattern. Thyroid gland output is profoundly affected by night levels of blue-light pollution and stress hormones.\n* **Step Count:** Commit to a steady, low-impact exercise regime (e.g. 7,000 steps daily) rather than burning high stress hormones in a crowded gym space.`;
      } else if (lowerQuery.includes("workout") || lowerQuery.includes("gym") || lowerQuery.includes("exercise") || lowerQuery.includes("steps") || lowerQuery.includes("cardio")) {
        responseText = `🏃 **Workout Optimization & Daily Steps**\n\nGreat question! Our clinical assessments show that **80% of fat loss and body composition shifts are regulated through custom food selection and active recovery.**\n\n* You are absolutely **exempt** from doing exhausting 2-hour daily gymnasium classes!\n* Aim instead for a realistic, joyful target of **${profile.activityLevel === "Sedentary" ? "5,000 - 7,000" : "8,000 - 10,000"} walks steps daily** to active thermal energy expenditure (NEAT).\n* This prevents high cortisol spikes (which signals the body to hoard belly fat) and protects joint cartilage thoroughly.`;
      } else if (lowerQuery.includes("deficit") || lowerQuery.includes("calorie") || lowerQuery.includes("calories")) {
        const estDeficit = profile.bmi > 25 ? "400 - 550" : "250 - 350";
        responseText = `🔥 **Your Tailored deficit and energy requirement**\n\nBased on your custom BMI profile of **${profile.bmi} (${profile.bmiCategory})** and age parameters:\n\n* **Ideal Calorie Margin:** We recommend a gentle, organic calorie gap of **~${estDeficit} kcal** per day.\n* No meticulous weight-scale calculations are required. We achieve this naturally by adjusting dinner timings, increasing green counts, and replacing high-density oils with traditional options.\n* This protects your vital organ functions while cleanly shrinking adipose white fat deposits.`;
      } else {
        responseText = `✨ **Personalized Coach Counsel**\n\nHello **${profile.name}**! For your custom wellness target (**${profile.goal}**), we design your plan directly around standard home food habits:\n\n* **Diet Preference:** ${profile.dietaryPreference}\n* **Personalized Vitals:** BMI of ${profile.bmi} with steady metabolic deficit requirements.\n\n*We rely 100% on simple, offline, natural kitchen adjustments rather than forcing restrictive supplements, pills, or starvation diets. Let me know if you would like to know about simple food swaps, hypothyroidism, or snack recipes!*`;
      }

      setChatMessages(prev => [...prev, {
        id: `m-ai-${Date.now()}`,
        role: "assistant",
        content: responseText
      }]);
      setChatLoading(false);
    }, 400);
  };

  // Date and Time setups
  const getNextFourDays = () => {
    const days = [];
    const dateToday = new Date();
    for (let i = 1; i <= 5; i++) {
      const nextDate = new Date(dateToday);
      nextDate.setDate(dateToday.getDate() + i);
      const textDay = nextDate.toLocaleDateString("en-US", { weekday: "short" });
      const textDate = nextDate.toLocaleDateString("en-US", { day: "numeric", month: "short" });
      days.push({ id: nextDate.toISOString().split("T")[0], day: textDay, date: textDate });
    }
    return days;
  };

  const handleBookConsultation = () => {
    if (!selectedDate || !selectedTime) return;
    setBookingConfirmed(true);
  };

  // Calculator configurations
  const calculateTotalSavedCalories = () => {
    let saved = 0;
    activeSwaps.forEach(sw => {
      if (swappedIds.includes(sw.id)) {
        saved += sw.caloriesSaved;
      }
    });
    return saved;
  };

  // BMI Gauge computations
  const getBmiNeedleRotationAngle = (bmiVal: number) => {
    // Range maps from 15 to 35 representing 0 to 180 degrees
    const minBmi = 15;
    const maxBmi = 35;
    const boundedBmi = Math.max(minBmi, Math.min(maxBmi, bmiVal));
    const ratio = (boundedBmi - minBmi) / (maxBmi - minBmi);
    return ratio * 180; // inside semi-circle limits
  };

  // Est timeline calculations (e.g. drop 15kg in 15 weeks, approx 0.8kg-1kg per week is safe)
  const calculateWeightLossDurationWeeks = () => {
    const weightDiff = profile.currentWeight - profile.targetWeight;
    if (weightDiff <= 0) return 0;
    // Fitelo realistic expectation is 0.7kg - 1kg a week
    return Math.ceil(weightDiff / 0.8);
  };

  const getEstimatedTargetDate = () => {
    const weeks = calculateWeightLossDurationWeeks();
    const date = new Date();
    date.setDate(date.getDate() + (weeks * 7));
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Top Banner Status */}
      <div className="bg-gradient-to-r from-[#0b1a12] to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-brand-green-500/15 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green-500/10 rounded-full blur-3xl" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-green-500/20 text-brand-green-100 text-xs font-semibold rounded-full border border-brand-green-500/20 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Custom Metabolic Report Locked
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
              Aishwarya's Fitelo Blueprint
            </h1>
            <p className="mt-1 text-sm text-gray-300">
              Personalized wellness correction guide formulated on {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button 
              onClick={onReset}
              id="btn-back-home"
              className="px-4 py-2 bg-brand-green-600 hover:bg-brand-green-700 hover:scale-[1.02] active:scale-[0.98] text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-md shadow-brand-green-600/10 font-sans"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </button>
            <button 
              onClick={onReset}
              id="btn-retake-quiz"
              className="px-4 py-2 bg-slate-800 text-gray-200 text-xs font-bold rounded-xl border border-slate-700 hover:bg-slate-700 transition flex items-center gap-1.5 cursor-pointer font-sans"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Main Bento Grid Insights Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
        
        {/* Left Column: BMI Dial Gauge - Grid Span 5 */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-150 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <span className="font-display font-bold text-gray-900 flex items-center gap-2">
                <Info className="w-4.5 h-4.5 text-brand-green-700" />
                BMI & Body Index
              </span>
              <span className="bg-slate-100 text-gray-500 text-[10px] font-bold uppercase py-0.5 px-2 rounded-full font-mono">
                Formula calibrated
              </span>
            </div>

            {/* SVG Arc Gauge */}
            <div className="relative flex flex-col items-center py-4">
              <svg className="w-60 h-32" viewBox="0 0 100 50">
                {/* Underweight Arc: Blue */}
                <path d="M10,48 A40,40 0 0,1 30,13" fill="none" stroke="#60a5fa" strokeWidth="8" strokeLinecap="round" />
                {/* Normal Arc: Orange/Amber */}
                <path d="M30,13 A40,40 0 0,1 70,13" fill="none" stroke="#f97316" strokeWidth="8" />
                {/* Overweight Arc: Red/Orange */}
                <path d="M70,13 A40,40 0 0,1 90,48" fill="none" stroke="#ea580c" strokeWidth="8" strokeLinecap="round" />
                
                {/* Needle indicator pivot */}
                <circle cx="50" cy="48" r="4" fill="#374151" />
                {/* Rotational Needle Indicator */}
                <line 
                  x1="50" y1="48" x2="50" y2="16" 
                  stroke="#374151" strokeWidth="2.5" strokeLinecap="round"
                  style={{ 
                    transformOrigin: "50px 48px",
                    transform: `rotate(${getBmiNeedleRotationAngle(profile.bmi) - 90}deg)`,
                    transition: "transform 1.5s cubic-bezier(0.18, 0.89, 0.32, 1.28)"
                  }}
                />
              </svg>

              {/* Numerical readout */}
              <div className="text-center -mt-6">
                <span className="block font-sans text-4xl font-extrabold text-brand-charcoal leading-none">
                  {profile.bmi}
                </span>
                <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  profile.bmi < 18.5 
                    ? "bg-blue-100 text-blue-700" 
                    : profile.bmi < 25 
                    ? "bg-brand-green-100 text-brand-green-600" 
                    : "bg-rose-100 text-rose-700"
                }`}>
                  {profile.bmiCategory}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs text-gray-500 mt-4 leading-relaxed">
            <span className="font-bold text-gray-800 block mb-1">Clinic Diagnostic Note:</span>
            Your calculated BMI index indicates **{profile.bmiCategory.toLowerCase()}** parameters. People targeting weight correction for this tier experience high benefits via low-glycemic, portion-controlled home dietary adjustments.
          </div>
        </div>

        {/* Right Column: Weight Loss Target Milestones - Grid Span 7 */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-150 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <span className="font-display font-bold text-gray-900 flex items-center gap-2">
                <Flame className="w-4.5 h-4.5 text-rose-500" />
                Milestone Weight Loss Timeline
              </span>
              <span className="bg-rose-50 text-rose-600 text-[10px] font-bold uppercase py-0.5 px-2 rounded-full font-mono">
                Realistic Timeline
              </span>
            </div>

            {/* Interactive Weight track line */}
            <div className="relative border-l-2 border-brand-green-100 pl-6 ml-3 py-2 space-y-6">
              
              {/* Milestone 1 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-brand-green-600 border-2 border-white flex items-center justify-center shadow-sm" />
                <div className="flex items-baseline justify-between">
                  <h4 className="text-sm font-extrabold text-gray-900">Current Weight Baseline</h4>
                  <span className="text-xs font-mono font-bold text-gray-500 bg-slate-100 px-2 py-0.5 rounded">
                    {profile.currentWeight} Kg
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">Initial water balance stabilization and inflammation control.</p>
              </div>

              {/* Milestone 2 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-brand-green-500 border-2 border-white flex items-center justify-center shadow-sm" />
                <div className="flex items-baseline justify-between">
                  <h4 className="text-sm font-extrabold text-gray-900">Endocrine Set Reset (Weeks 1-4)</h4>
                  <span className="text-xs font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                    ~ -4.5 Kg
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">Fat oxidation speed increases, repairing cellular metabolic levels.</p>
              </div>

              {/* Milestone 3 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-brand-green-500 border-2 border-white flex items-center justify-center shadow-sm animate-pulse" />
                <div className="flex items-baseline justify-between">
                  <h4 className="text-sm font-extrabold text-gray-950">Target Achievement ({calculateWeightLossDurationWeeks()} Weeks)</h4>
                  <span className="text-xs font-mono font-extrabold text-brand-green-600 bg-emerald-50 px-2 py-0.5 rounded">
                    {profile.targetWeight} Kg
                  </span>
                </div>
                <p className="text-xs text-emerald-600 font-medium mt-0.5">Expected achievement target: **{getEstimatedTargetDate()}**</p>
              </div>

            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 border-t border-slate-100 pt-4">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
              <span className="block font-mono text-xl font-extrabold text-brand-green-700">
                {profile.currentWeight - profile.targetWeight} Kg
              </span>
              <span className="text-[10px] uppercase font-bold text-gray-400">Total Net Drop</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
              <span className="block font-mono text-xl font-extrabold text-brand-green-700">
                {calculateWeightLossDurationWeeks()} Weeks
              </span>
              <span className="text-[10px] uppercase font-bold text-gray-400">Safe Ideal Stage</span>
            </div>
          </div>
        </div>

      </div>

      {/* Sustainable Swapper Block: Section 2 */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-150 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4 mb-6">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-brand-green-700" />
              Fitelo Healthy Swapper
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Swap heavy caloric meals below to customize your schedule and watch your baseline target adjust.
            </p>
          </div>
          <div className="bg-brand-green-700 text-white font-mono py-1.5 px-4 rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-brand-green-700/15">
            💡 Calories Saved: <span className="text-amber-300 font-extrabold">{calculateTotalSavedCalories()} kcal</span> / day
          </div>
        </div>

        {/* Meal swap list */}
        <div className="space-y-4">
          {activeSwaps.map((sw) => {
            const isSwapped = swappedIds.includes(sw.id);
            return (
              <div 
                key={sw.id}
                className={`p-4 rounded-2xl border-2 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                  isSwapped 
                    ? "border-brand-green-500 bg-brand-green-100/10 shadow-sm" 
                    : "border-slate-150 bg-white hover:border-slate-350"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className={`mt-0.5 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase shrink-0 font-mono ${
                    isSwapped ? "bg-brand-green-600 text-white" : "bg-rose-100 text-rose-700"
                  }`}>
                    {sw.mealType}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-gray-400 line-through">{sw.original}</span>
                      <span className="text-xs text-gray-400 font-bold">→</span>
                      <span className="text-sm font-bold text-slate-900">{sw.swap}</span>
                    </div>
                    {isSwapped && (
                      <p className="text-xs text-slate-500 italic max-w-xl transition-all">
                        {sw.reason}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-dashed border-slate-200">
                  <div className="text-right">
                    <span className="block font-mono text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                      -{sw.caloriesSaved} kcal
                    </span>
                  </div>
                  <button
                    onClick={() => handleToggleSwap(sw.id)}
                    id={`btn-swap-meal-${sw.id}`}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                      isSwapped 
                        ? "bg-slate-100 hover:bg-slate-200 text-gray-700 border border-slate-200" 
                        : "bg-brand-green-600 hover:bg-brand-green-700 text-white shadow-sm"
                    }`}
                  >
                    {isSwapped ? "Reset" : "Swap Meal"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Embedded Live Counselling: Senior Metabolic Coach */}
      <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-150 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column Chat info span 4 */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="inline-flex p-2 bg-white text-brand-green-600 rounded-2xl shadow-sm border border-slate-100 mb-3">
              <Bot className="w-5 h-5 col-brand-green-700" />
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-gray-900 tracking-tight">
              Ask Fitelo's Senior Metabolic Coach
            </h3>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">
              Have burning questions about your thyroid, bloating, portion control, or craving management? Ask our customized, offline lifestyle counselor. Feel free to query about traditional foods and local swap guides.
            </p>
          </div>

          <div className="mt-4 space-y-2 border-t border-slate-200/50 pt-4">
            <span className="text-[10px] font-bold text-gray-400 uppercase block tracking-wider">Quick Prompts</span>
            <button 
              onClick={() => sendQuickPrompt("How to manage PCOD cravings in the evening?")}
              id="btn-prompt-1"
              className="w-full text-left p-2.5 bg-white border border-slate-200/60 hover:bg-slate-100 transition rounded-xl text-xs font-semibold text-gray-600 leading-snug cursor-pointer block"
            >
              "How to manage unexpected cravings?"
            </button>
            <button 
              onClick={() => sendQuickPrompt("Best homemade swap for White Rice in Lunch?")}
              id="btn-prompt-2"
              className="w-full text-left p-2.5 bg-white border border-slate-200/60 hover:bg-slate-100 transition rounded-xl text-xs font-semibold text-gray-600 leading-snug cursor-pointer block"
            >
              "Best homemade swap for White Rice?"
            </button>
          </div>
        </div>

        {/* Right Column Chatbox Panel span 8 */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/85 overflow-hidden shadow-sm aspect-video sm:aspect-auto sm:min-h-[440px] flex flex-col justify-between">
          {/* Chat message logs */}
          <div className="flex-1 p-4 md:p-6 overflow-y-auto max-h-[350px] space-y-4">
            {chatMessages.map((msg, index) => {
              const isAi = msg.role === "assistant";
              return (
                <div 
                  key={msg.id || index}
                  className={`flex gap-3 max-w-[85%] ${isAi ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border uppercase font-bold text-xs ${
                    isAi ? "bg-emerald-50 border-emerald-100 text-brand-green-600" : "bg-brand-green-600 border-brand-green-700 text-white"
                  }`}>
                    {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>
                  <div className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    isAi 
                      ? "bg-slate-50 text-slate-800 rounded-tl-none border border-slate-150" 
                      : "bg-brand-green-600 text-white rounded-tr-none shadow-sm"
                  }`}>
                    {msg.content.split("\n").map((line, lIdx) => {
                      // Basic clean markdown representation
                      let cleanLine = line;
                      if (line.startsWith("* ")) {
                        return <li key={lIdx} className="ml-3 list-disc mt-1">{line.replace("* ", "")}</li>;
                      }
                      if (line.includes("**")) {
                        const parts = line.split("**");
                        return (
                          <p key={lIdx} className="mt-1">
                            {parts.map((p, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-extrabold">{p}</strong> : p)}
                          </p>
                        );
                      }
                      return <p key={lIdx} className="mt-1">{cleanLine}</p>;
                    })}
                  </div>
                </div>
              );
            })}
            {chatLoading && (
              <div className="flex gap-3 max-w-[80%] mr-auto items-center">
                <div className="w-8 h-8 rounded-full bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center animate-spin">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-slate-50 p-3.5 rounded-2xl rounded-tl-none border border-slate-150 inline-flex items-center gap-1 text-xs text-gray-400">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Form chat input */}
          <form onSubmit={handleSendChatMessage} className="bg-slate-50 border-t border-slate-150 p-3 flex gap-2">
            <input 
              type="text"
              placeholder="Ask me: 'Can I eat paneer paratha?' or 'Suggest thyroid remedies'..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="flex-1 bg-white border border-slate-250/90 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 font-medium"
              id="input-chat-query"
              disabled={chatLoading}
            />
            <button
              type="submit"
              id="btn-send-message"
              className="bg-brand-green-600 hover:bg-brand-green-700 text-white w-10 h-10 rounded-xl flex items-center justify-center transition shrink-0 shadow-md shadow-emerald-700/10 cursor-pointer disabled:bg-slate-300"
              disabled={chatLoading || !userInput.trim()}
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Personalized Free Counseling Session Scheduling */}
      <div id="booking-section" className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 sm:p-8 rounded-3xl border border-emerald-100 shadow-sm">
        
        {bookingConfirmed ? (
          /* CONFIRMED BOOKING SUCCESS */
          <div className="text-center py-6 max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="font-display font-bold text-2xl text-gray-900 tracking-tight">Counselling Session Reserved!</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Awesome, **{profile.name}**! Your live metabolic clinical assessment has been scheduled.
            </p>
            <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm text-left divide-y divide-slate-100 text-xs sm:text-sm">
              <div className="py-2.5 flex justify-between">
                <span className="text-gray-400 font-semibold">Assigned Coach:</span>
                <span className="font-bold text-gray-800 flex items-center gap-1">👩‍⚕️ Dr. Ankita Dev (Senior Nutritionist)</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-gray-400 font-semibold">Call Date:</span>
                <span className="font-bold text-gray-800">{getNextFourDays().find(d => d.id === selectedDate)?.date || selectedDate}</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-gray-400 font-semibold">Call Slot:</span>
                <span className="font-bold text-gray-800">{selectedTime} (Local Time)</span>
              </div>
            </div>
            <p className="text-xs text-rose-500 font-semibold flex items-center justify-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>We just sent a calendar invite reminder to {profile.phone} on WhatsApp!</span>
            </p>
            <a 
              href="https://wa.me/"
              target="_blank"
              referrerPolicy="no-referrer"
              id="cta-join-whatsapp"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-800/10 transition mt-2 text-xs sm:text-sm"
            >
              <Smartphone className="w-4 h-4" />
              Join WhatsApp Room
            </a>
          </div>
        ) : (
          /* REGULAR BOOKING PANEL */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Info details span 5 */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-green-100 text-brand-green-700 text-xs font-bold rounded-full uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5" />
                Bonus Qualified
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                Unlock Free 1-on-1 Consultation
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Because machine calculations can only go so far, our senior medical dietitian **Dr. Ankita Dev** will discuss your endocrine conditions, family dietary habits, and answer PCOS/Thyroid questions during a 15-minute diagnostic call!
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                <Shield className="w-4 h-4 text-brand-green-700" />
                <span>Zero obligation, 100% complimentary today.</span>
              </div>
            </div>

            {/* Selection modules panel span 7 */}
            <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-brand-green-100/60 shadow-sm space-y-4">
              
              {/* Date selections */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  Select Free Date Slot
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {getNextFourDays().map((dIdx) => (
                    <button
                      key={dIdx.id}
                      type="button"
                      onClick={() => setSelectedDate(dIdx.id)}
                      id={`btn-select-date-slot-${dIdx.id}`}
                      className={`p-2.5 rounded-xl border-2 transition-all text-center cursor-pointer ${
                        selectedDate === dIdx.id 
                          ? "border-brand-green-600 bg-brand-green-100/20 text-brand-green-700 font-bold" 
                          : "border-slate-150 bg-white text-gray-600 hover:border-slate-350 text-xs"
                      }`}
                    >
                      <span className="block text-[10px] uppercase font-bold text-gray-400 leading-none">{dIdx.day}</span>
                      <span className="block text-xs font-bold mt-1 leading-none">{dIdx.date}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time slots */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  Select Call Time
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["10:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "06:00 PM"].map((tIdx, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedTime(tIdx)}
                      id={`btn-select-time-slot-${idx}`}
                      className={`p-2 text-xs font-bold rounded-xl border-2 transition-all text-center cursor-pointer ${
                        selectedTime === tIdx 
                          ? "border-brand-green-600 bg-brand-green-100/20 text-brand-green-700" 
                          : "border-slate-150 bg-white text-gray-600 hover:border-slate-350"
                      }`}
                    >
                      {tIdx}
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA Booking Button */}
              <button
                type="button"
                onClick={handleBookConsultation}
                disabled={!selectedDate || !selectedTime}
                id="btn-confirm-consultation-booking"
                className="w-full bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold py-3 px-4 rounded-xl transition shadow-lg shadow-brand-green-500/15 flex items-center justify-center gap-2 cursor-pointer disabled:bg-slate-200 disabled:text-gray-400"
              >
                <UserCheck className="w-4.5 h-4.5" />
                Confirm Free Booking Block
              </button>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
