import React, { useState } from "react";
import { 
  ArrowRight, ArrowLeft, Heart, User, Sparkles, Scale, Activity, Apple, 
  HelpCircle, CheckCircle, Smartphone, Mail, Lock, ShieldCheck 
} from "lucide-react";
import { UserProfile } from "../types";

interface AssessmentQuizProps {
  onComplete: (profile: UserProfile) => void;
}

export default function AssessmentQuiz({ onComplete }: AssessmentQuizProps) {
  const [step, setStep] = useState<number>(1);
  const [isMetric, setIsMetric] = useState<boolean>(true); // True = kg/cm, False = lbs/ft-in

  // Form States
  const [gender, setGender] = useState<"Male" | "Female">("Female");
  const [goal, setGoal] = useState<string>("Weight Loss & Metabolism");
  const [ageGroup, setAgeGroup] = useState<string>("20-29 Years");
  const [activityLevel, setActivityLevel] = useState<"Sedentary" | "Lightly Active" | "Moderately Active" | "Highly Active">("Sedentary");
  const [dietaryPreference, setDietaryPreference] = useState<"Vegetarian" | "Non-Vegetarian" | "Eggetarian" | "Vegan">("Vegetarian");
  const [selectedObstacles, setSelectedObstacles] = useState<string[]>([]);
  
  // Slide details
  const [height, setHeight] = useState<number>(160); // cm
  const [currentWeight, setCurrentWeight] = useState<number>(70); // kg
  const [targetWeight, setTargetWeight] = useState<number>(55); // kg

  // User contact
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [acceptWhatsApp, setAcceptWhatsApp] = useState<boolean>(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Loading analysis State
  const [analyzingState, setAnalyzingState] = useState<boolean>(false);
  const [analysisProgress, setAnalysisProgress] = useState<number>(0);
  const [analysisMessage, setAnalysisMessage] = useState<string>("");

  const obstaclesList = [
    { id: "emotional", label: "Emotional / Stress Eating" },
    { id: "metabolism", label: "Slow Metabolism / Bloating" },
    { id: "retention", label: "Water Retention & Swelling" },
    { id: "cravings", label: "Late Night Sweet Cravings" },
    { id: "time", label: "Lack of Time (Busy Schedule)" },
    { id: "eating_out", label: "Frequent Eating Out / Travel" }
  ];

  const toggleObstacle = (id: string) => {
    if (selectedObstacles.includes(id)) {
      setSelectedObstacles(selectedObstacles.filter(o => o !== id));
    } else {
      setSelectedObstacles([...selectedObstacles, id]);
    }
  };

  // Unit conversion helpers
  const cmToFtIn = (cm: number) => {
    const totalInches = cm / 2.54;
    const feet = Math.floor(totalInches / 12);
    const inches = Math.round(totalInches % 12);
    return `${feet}'${inches}"`;
  };

  const kgToLbs = (kg: number) => {
    return Math.round(kg * 2.20462);
  };

  // Live real-time calculations
  const calculateRealTimeBMI = () => {
    const heightInMeters = height / 100;
    if (heightInMeters === 0) return 0;
    return parseFloat((currentWeight / (heightInMeters * heightInMeters)).toFixed(1));
  };

  const getBmiCategory = (bmiVal: number) => {
    if (bmiVal < 18.5) return "Underweight";
    if (bmiVal < 25) return "Normal Weight";
    if (bmiVal < 30) return "Overweight";
    return "Obese Class";
  };

  const handleNext = () => {
    if (step < 6) {
      setStep(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = "Please enter your name";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) tempErrors.email = "Please enter a valid email address";
    if (!phone.trim() || phone.length < 8) tempErrors.phone = "Please enter a valid active phone number";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    setAnalyzingState(true);
    let duration = 3000;
    let ticker = 0;
    const intervalTime = 60;
    const stepsCount = duration / intervalTime;
    
    // Animate custom messages simulating diagnostic calculations
    const messages = [
      "Securing connection pipeline...",
      "Calibrating BMI parameters...",
      "Correlating endocrine historical metrics...",
      "Sieving local ingredient recipes...",
      "Synthesizing optimal macronutrient layouts...",
      "Constructing personalized lifestyle correction guide..."
    ];

    const timer = setInterval(() => {
      ticker += 1;
      const progressPercent = Math.min(100, Math.round((ticker / stepsCount) * 100));
      setAnalysisProgress(progressPercent);
      
      const messageIndex = Math.min(
        messages.length - 1,
        Math.floor((progressPercent / 100) * messages.length)
      );
      setAnalysisMessage(messages[messageIndex]);

      if (progressPercent >= 100) {
        clearInterval(timer);
        
        // Formulate final UserProfile package and submit
        const finalBmi = calculateRealTimeBMI();
        const bmr = Math.round(
          gender === "Female" 
            ? (10 * currentWeight) + (6.25 * height) - (5 * 30) - 161 
            : (10 * currentWeight) + (6.25 * height) - (5 * 30) + 5
        );
        const dailyCalVal = Math.round(bmr * (activityLevel === "Sedentary" ? 1.2 : activityLevel === "Lightly Active" ? 1.375 : 1.55) - 400);

        const profile: UserProfile = {
          gender,
          goal,
          ageGroup,
          activityLevel,
          dietaryPreference,
          obstacles: selectedObstacles.map(id => obstaclesList.find(o => o.id === id)?.label || id),
          currentWeight,
          targetWeight,
          height,
          name,
          email,
          phone,
          bmi: finalBmi,
          bmiCategory: getBmiCategory(finalBmi),
          bmr,
          dailyCaloricTarget: dailyCalVal
        };

        setAnalyzingState(false);
        onComplete(profile);
      }
    }, intervalTime);
  };

  const progressPercentage = Math.round(((step - 1) / 5) * 100);

  return (
    <div className="w-full max-w-full mx-auto bg-white rounded-3xl border border-slate-150 shadow-xl overflow-hidden my-6">
      {analyzingState ? (
        /* ANALYZING METRIC/LIFESTYLE STATE */
        <div className="p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-[450px]">
          <div className="relative mb-6">
            <div className="w-24 h-24 rounded-full border-4 border-slate-100 border-t-brand-green-500 animate-spin flex items-center justify-center">
              <Heart className="w-10 h-10 text-rose-500 animate-pulse-glow" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
               <Sparkles className="w-5 h-5 text-brand-green-600 animate-bounce" />
            </div>
          </div>
          <h3 className="font-display font-bold text-2xl text-gray-900">Customizing Your Plan</h3>
          <p className="text-gray-500 mt-2 text-sm max-w-sm h-10 italic">
            "{analysisMessage}"
          </p>
          <div className="w-full bg-slate-100 rounded-full h-2 mt-6 overflow-hidden">
            <div 
              className="bg-brand-green-600 h-2 rounded-full transition-all duration-75 relative"
              style={{ width: `${analysisProgress}%` }}
            />
          </div>
          <span className="text-brand-green-700 font-mono text-sm font-semibold mt-2">
            {analysisProgress}% Calculated
          </span>
        </div>
      ) : (
        /* INTERACTIVE STEPPER */
        <div>
          {/* Header Progress Bar */}
          <div className="bg-white p-4 px-6 flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 font-mono">
              Step {step} of 6
            </span>
            <div className="flex-1 max-w-[200px] bg-slate-250 h-2 mx-4 rounded-full overflow-hidden">
              <div 
                className="bg-brand-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <button 
              onClick={() => setIsMetric(!isMetric)}
              id="btn-toggle-units"
              className="px-2.5 py-1 bg-slate-200 hover:bg-slate-250 transition text-[10px] font-bold rounded text-gray-600 uppercase"
            >
              {isMetric ? "Imperial (Lbs/Ft)" : "Metric (Kg/Cm)"}
            </button>
          </div>

          <div className="p-6 sm:p-8 min-h-[380px] flex flex-col justify-between">
            {/* STEP 1: GENDER */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="inline-flex p-2 bg-slate-100 text-brand-green-600 rounded-2xl mb-2">
                    <User className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 tracking-tight">
                    Let's personalize your lifestyle plan
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Select your gender to kickstart custom metabolic calculations.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <button
                    onClick={() => { setGender("Female"); handleNext(); }}
                    id="btn-select-female"
                    className={`p-6 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-3 relative overflow-hidden group ${
                      gender === "Female" 
                        ? "border-brand-green-500 bg-brand-green-50 shadow-md" 
                        : "border-slate-150 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="w-14 h-14 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 border border-rose-200">
                      <span className="text-2xl">👩</span>
                    </div>
                    <div>
                      <span className="block font-semibold text-gray-900 group-hover:text-brand-green-700">Female</span>
                      <span className="text-[10px] text-gray-400">PCOS, Thyroid, Post-Pregnancy support</span>
                    </div>
                  </button>

                  <button
                    onClick={() => { setGender("Male"); handleNext(); }}
                    id="btn-select-male"
                    className={`p-6 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-3 relative overflow-hidden group ${
                      gender === "Male" 
                        ? "border-brand-green-500 bg-brand-green-50 shadow-md" 
                        : "border-slate-150 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="w-14 h-14 rounded-full bg-sky-100 flex items-center justify-center text-sky-500 border border-sky-250">
                      <span className="text-2xl">👨</span>
                    </div>
                    <div>
                      <span className="block font-semibold text-gray-900 group-hover:text-brand-green-700">Male</span>
                      <span className="text-[10px] text-gray-400">Muscle gain, visceral fat loss</span>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: HEALTH GOAL */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="text-center">
                  <div className="inline-flex p-2 bg-slate-100 text-rose-500 rounded-2xl mb-2">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 tracking-tight">
                    What is your primary health goal?
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Our customized routines address specific metabolic and hormonal scenarios.
                  </p>
                </div>

                <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1">
                  {[
                    { title: "Weight Loss & Metabolism", desc: "Shed stubborn fat, boost fat burning power" },
                    { title: "Manage PCOS / PCOD", desc: "Regulate irregular cycles, control insulin & facial hair" },
                    { title: "Manage Thyroid Problems", desc: "Support sluggish thyroid gland, alleviate daily fatigue" },
                    { title: "Manage Diabetes / Pre-Diabetes", desc: "Aids blood sugar regulation and HbA1c normalization" },
                    { title: "Post-Pregnancy Correction", desc: "Shed puppy fat safely, balance nutrition lactation" },
                    { title: "General Fitness & Longevity", desc: "Optimize lifestyle longevity, stress, quality sleep" }
                  ].map((g, idx) => (
                    <button
                      key={idx}
                      onClick={() => { setGoal(g.title); handleNext(); }}
                      id={`btn-select-goal-${idx}`}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between group ${
                        goal === g.title 
                          ? "border-brand-green-500 bg-brand-green-50" 
                          : "border-slate-150 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div>
                        <span className="block font-semibold text-gray-900 text-sm sm:text-base">{g.title}</span>
                        <span className="text-xs text-gray-400 block mt-0.5">{g.desc}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        goal === g.title ? "border-brand-green-600 bg-brand-green-600" : "border-gray-300"
                      }`}>
                        {goal === g.title && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: AGE GROUP & LIFETSTYLE */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="inline-flex p-2 bg-slate-100 text-amber-500 rounded-2xl mb-2">
                    <Activity className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 tracking-tight">
                    Age & physical activity logs
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Help us calculate accurate Basal Metabolic Rate (BMR).
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Age selector */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                      Select Age Bracket
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Under 20", "20-29", "30-39", "40-49", "50-59", "60+"].map((age, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setAgeGroup(`${age} Years`)}
                          id={`btn-select-age-${idx}`}
                          className={`py-2 text-sm font-semibold rounded-xl border-2 transition ${
                            ageGroup === `${age} Years` 
                              ? "border-brand-green-600 bg-brand-green-50 text-brand-green-700" 
                              : "border-slate-150 bg-white text-gray-600 hover:border-slate-300"
                          }`}
                        >
                          {age}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Activity levels */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                      Daily Activity Level
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { level: "Sedentary", label: "Desk Job / Lazy movement" },
                        { level: "Lightly Active", label: "Light walks (1-3 days/wk)" },
                        { level: "Moderately Active", label: "Workouts (3-5 days/wk)" },
                        { level: "Highly Active", label: "Daily strenuous exercise" }
                      ].map((act, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActivityLevel(act.level as any)}
                          id={`btn-select-activity-${idx}`}
                          className={`p-3 text-left rounded-xl border-2 transition text-xs sm:text-sm ${
                            activityLevel === act.level 
                              ? "border-brand-green-600 bg-brand-green-50" 
                              : "border-slate-150 bg-white hover:border-slate-300"
                          }`}
                        >
                          <span className="block font-semibold text-gray-900">{act.level}</span>
                          <span className="text-[10px] text-gray-400 block mt-0.5">{act.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: DIETS & OBSTACLES */}
            {step === 4 && (
              <div className="space-y-5">
                <div className="text-center">
                  <div className="inline-flex p-2 bg-slate-100 text-brand-green-600 rounded-2xl mb-2">
                    <Apple className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 tracking-tight">
                    Eating preferences & obstacles
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Your customized menus adapt strictly to your choice of food index.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                    Food Preference
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {["Vegetarian", "Non-Vegetarian", "Eggetarian", "Vegan"].map((pref, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setDietaryPreference(pref as any)}
                        id={`btn-select-pref-${idx}`}
                        className={`py-2 px-1 text-center font-semibold rounded-xl border-2 transition text-xs ${
                          dietaryPreference === pref 
                            ? "border-brand-green-600 bg-brand-green-50 text-brand-green-700" 
                            : "border-slate-150 bg-white text-gray-600 hover:border-slate-300"
                        }`}
                      >
                        {pref}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                    Metabolic Obstacles (Select all that apply)
                  </label>
                  <div className="grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto pr-1">
                    {obstaclesList.map((obs, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleObstacle(obs.id)}
                        id={`btn-toggle-obstacle-${idx}`}
                        className={`p-2.5 text-left rounded-xl border-2 transition-all flex items-center gap-2 text-xs font-medium cursor-pointer ${
                          selectedObstacles.includes(obs.id)
                            ? "border-brand-green-600 bg-brand-green-50 text-brand-green-700"
                            : "border-slate-150 bg-white text-gray-600 hover:border-slate-300"
                        }`}
                      >
                        <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition ${
                          selectedObstacles.includes(obs.id) ? "bg-brand-green-600 border-brand-green-600" : "border-gray-300"
                        }`}>
                          {selectedObstacles.includes(obs.id) && (
                            <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className="truncate">{obs.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: MEASUREMENT SLIDERS */}
            {step === 5 && (
              <div className="space-y-4">
                <div className="text-center">
                  <div className="inline-flex p-2 bg-slate-100 text-purple-600 rounded-2xl mb-2">
                    <Scale className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 tracking-tight">
                    Body measurements inputs
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Our algorithms map timelines using target metrics.
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Height slider */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-150">
                    <div className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                      <span>Height</span>
                      <span className="text-brand-green-700 font-mono text-sm leading-none">
                        {isMetric ? `${height} cm` : cmToFtIn(height)}
                      </span>
                    </div>
                    <input 
                      type="range"
                      min={120}
                      max={220}
                      value={height}
                      onChange={(e) => setHeight(parseInt(e.target.value))}
                      id="range-height"
                      className="w-full h-1.5 bg-slate-200 rounded-full appearance-none cursor-pointer accent-brand-green-600"
                    />
                  </div>

                  {/* Weight slider */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-150">
                    <div className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                      <span>Current Weight</span>
                      <span className="text-rose-600 font-mono text-sm leading-none">
                        {isMetric ? `${currentWeight} kg` : `${kgToLbs(currentWeight)} lbs`}
                      </span>
                    </div>
                    <input 
                      type="range"
                      min={35}
                      max={185}
                      value={currentWeight}
                      onChange={(e) => setCurrentWeight(parseInt(e.target.value))}
                      id="range-current-weight"
                      className="w-full h-1.5 bg-slate-250 rounded-full appearance-none cursor-pointer accent-brand-green-600"
                    />
                  </div>

                  {/* Target weight Slider */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-150">
                    <div className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                      <span>Target Weight Goal</span>
                      <span className="text-emerald-600 font-mono text-sm leading-none">
                        {isMetric ? `${targetWeight} kg` : `${kgToLbs(targetWeight)} lbs`}
                      </span>
                    </div>
                    <input 
                      type="range"
                      min={35}
                      max={120}
                      value={targetWeight}
                      onChange={(e) => setTargetWeight(parseInt(e.target.value))}
                      id="range-target-weight"
                      className="w-full h-1.5 bg-slate-250 rounded-full appearance-none cursor-pointer accent-brand-green-600"
                    />
                  </div>

                  {/* Live real-time baseline BMI calculation */}
                  <div className="flex items-center justify-between pt-3 flex-wrap">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-gray-400 uppercase">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Live Base BMI</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-base font-extrabold text-brand-green-700">
                        {calculateRealTimeBMI()}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        calculateRealTimeBMI() < 18.5 
                          ? "bg-amber-100 text-amber-700" 
                          : calculateRealTimeBMI() < 25 
                          ? "bg-emerald-100 text-brand-green-700 font-bold" 
                          : "bg-rose-100 text-rose-700"
                       }`}>
                        {getBmiCategory(calculateRealTimeBMI())}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: CONTACT INFORMATION */}
            {step === 6 && (
              <div className="space-y-4">
                <div className="text-center">
                  <div className="inline-flex p-2 bg-emerald-50 text-brand-green-600 rounded-2xl mb-2">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 tracking-tight">
                    Where should we send your analysis?
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Calculate your metabolic age, deficit plan, and personalized macros.
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                      Your First Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 w-4 h-4 text-gray-405" />
                      <input 
                        type="text"
                        placeholder="e.g. Aishwarya"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        id="input-name"
                        className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green-500 font-semibold"
                      />
                    </div>
                    {errors.name && <p className="text-[10px] text-rose-500 mt-0.5 font-bold">{errors.name}</p>}
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 w-4 h-4 text-gray-405" />
                      <input 
                        type="email"
                        placeholder="e.g. aishwarya@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        id="input-email"
                        className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green-500 font-semibold"
                      />
                    </div>
                    {errors.email && <p className="text-[10px] text-rose-500 mt-0.5 font-bold">{errors.email}</p>}
                  </div>

                  {/* Phone field */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                      WhatsApp Number (For Free Coach Consultation)
                    </label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-2.5 w-4 h-4 text-gray-405" />
                      <input 
                        type="tel"
                        placeholder="e.g. 9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        id="input-phone"
                        className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green-500 font-semibold"
                      />
                    </div>
                    {errors.phone && <p className="text-[10px] text-rose-500 mt-0.5 font-bold">{errors.phone}</p>}
                  </div>

                  {/* WhatsApp opt-in */}
                  <div className="pt-1 flex items-start gap-2 select-none">
                    <input 
                      type="checkbox"
                      checked={acceptWhatsApp}
                      onChange={(e) => setAcceptWhatsApp(e.target.checked)}
                      id="input-whatsapp-optin"
                      className="mt-0.5 rounded text-brand-green-600 focus:ring-brand-green-500 cursor-pointer"
                    />
                    <label htmlFor="input-whatsapp-optin" className="text-[11px] text-gray-500 font-medium leading-tight cursor-pointer">
                      I want to receive diagnostic charts, health hacks and book my consultation using WhatsApp.
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Footer Buttons */}
            <div className="flex items-center gap-3 pt-6 mt-4">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  id="btn-quiz-back"
                  className="px-4 py-2 border-2 border-slate-200 hover:border-slate-350 transition text-sm font-bold rounded-xl text-gray-600 flex items-center gap-1.5 shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              )}
              
              <button
                type="button"
                onClick={handleNext}
                id="btn-quiz-next"
                className="flex-1 bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold py-2.5 px-4 rounded-xl transition shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2"
              >
                {step === 6 ? "Unlock Analysis" : "Continue"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Trust privacy bar */}
      <div className="bg-white p-3 px-6 flex items-center justify-center gap-1.5 text-[10px] text-gray-400 font-medium font-sans">
        <Lock className="w-3.5 h-3.5 text-brand-green-600 font-bold" />
        <span>100% Secure & Compliant with HIPAA standards. Your email/phone is never shared.</span>
      </div>
    </div>
  );
}
