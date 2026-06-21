import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Flame, Sparkles, AlertCircle, Dumbbell } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
}

const FAQ_KNOWLEDGE_BASE = [
  {
    keywords: ["grocery", "groceries", "exotic", "organic", "expensive", "buy", "market", "items"],
    question: "Do I need to buy expensive, exotic organic foods?",
    answer: "Hey champion! Absolutely not. I design plans around standard, local, home-cooked Indian meals (roti, paneer, idli, dal, sabzi). No fancy superfoods or expensive grocery lists. Just simple, smart kitchen swaps and portion calibration that align with your lifestyle. Save that money for solid athletic gear instead!"
  },
  {
    keywords: ["trainer", "gym", "gyms", "local", "personal block", "coach"],
    question: "How is your coaching different from a standard gym trainer?",
    answer: "Look, a standard trainer on the gym floor only watches you for 60 minutes and often tries to sell you high-commission synthetic supplements. My coaching stays with you for all 24 hours of the day. We tackle your metabolism, hormones (TSH/PCOS), stress levels, sleep cycles, and custom daily home foods—all without demanding you lift heavy or burn out. Accountability is key!"
  },
  {
    keywords: ["workout", "workouts", "exercise", "hours", "training", "sweat", "lift"],
    question: "Do I have to live in the gym or workout 2+ hours daily?",
    answer: "No way! That is a direct road to burnout and injury. 80% of sustainable fat loss and metabolic recovery actually happens in your kitchen through smart nutritional swaps. For workouts, we start with realistic daily walking targets and simple, strength-building home movements. No exhausting gym grind required!"
  },
  {
    keywords: ["brain fog", "fog", "protein", "low carb", "ketosis", "keto", "exhaustion", "carb"],
    question: "Will I get brain fog from a low-carb diet on your plan?",
    answer: "Absolutely not! I completely reject standard crash diets that starve your body of carbs. That is why people get hair loss, mood swings, and mental fog. We keep native rotis, ancient grains, and healthy fats locked in so your energy peaks throughout the day while your fat oxidation active metrics smash records."
  },
  {
    keywords: ["supplement", "supplements", "pills", "pill", "tea", "powder", "powders", "protein shake"],
    question: "Do we have to take toxic fat burners or chemical powders?",
    answer: "Never! Over my 12 years of coaching, I have never pushed single-pill solutions, fast-burn teas, or chemical fat burners. They destroy your liver and hormones. Our entire transformation relies on standard, wholesome ingredients from your kitchen cabinet. Real clean food, real results. End of story!"
  },
  {
    keywords: ["pcos", "pcod", "thyroid", "liver", "bloating", "hormone", "hormones", "tsh"],
    question: "Can you help reverse chronic issues like PCOS or Thyroid?",
    answer: "We tackle it head-on! We reverse hormonal resistance by looking at the root cause. By introducing Low-GI food alternatives, optimizing essential trace micro-nutrients, prioritizing healthy native fats, and tracking continuous stress triggers, we help ease thyroid levels and naturally manage insulin resistance."
  },
  {
    keywords: ["rice", "potato", "potatoes", "white rice", "roti", "eat", "enjoy"],
    question: "Can I still eat white rice and potatoes on your plan?",
    answer: "Yes, 100%! Restricting your absolute favorite native foods is a complete trap that always triggers massive binge eating later. I will coach you on the exact food timing and precise portion control so you can comfortably eat rice or potatoes without stalling your active fat loss."
  },
  {
    keywords: ["personalize", "lifestyle plan", "personalize lifestyle", "lifestyle", "formula", "plan"],
    question: "How do you build a customized plan for my body?",
    answer: "We tap into our offline, private knowledge base of 2 Lakh+ successful transformations. We take your height, weight, activity variables, and kitchen preferences to generate an optimal calorie-deficit guide and smart swap system—completely private and off-the-grid. No remote AI systems have access to your details!"
  }
];

export default function HelpWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "⚡ Boom! Coach Ameya here. Welcome to your personal 100% offline trainer assistant terminal!\n\nNo artificial intelligence, no robots here—just honest, certified coaching science and rock-solid accountability. Let's get you in top shape!\n\nType any fitness keyword like 'rice', 'gym', 'PCOS', 'hormones' or tap a quick-assist query card below so I can give you my honest trainer take!"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSelectQuestion = (question: string, answer: string) => {
    const userMsg: Message = {
      id: `q-usr-${Date.now()}`,
      sender: "user",
      text: question
    };

    const replyMsg: Message = {
      id: `q-bot-${Date.now()}`,
      sender: "bot",
      text: answer
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const query = inputValue.trim();
    const userMsg: Message = {
      id: `msg-usr-${Date.now()}`,
      sender: "user",
      text: query
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");

    // Look for matching keyword in the offline knowledge base
    setTimeout(() => {
      const lowerQuery = query.toLowerCase();
      let matchedAns = "";

      for (const faq of FAQ_KNOWLEDGE_BASE) {
        if (faq.keywords.some((keyword) => lowerQuery.includes(keyword))) {
          matchedAns = faq.answer;
          break;
        }
      }

      if (matchedAns) {
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-bot-${Date.now()}`,
            sender: "bot",
            text: matchedAns
          }
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-bot-${Date.now()}`,
            sender: "bot",
            text: "🔍 Coach Ameya here! I scanned my custom training knowledge base for that query. Since I don't use remote AI systems to protect your data privacy, here are my core rules for you:\n\n• Kitchen Priority: 80% of your results are built right in your kitchen with smart, home-cooked swaps.\n• Clean Fuel: Zero pills, chemical powders, or toxic fat burners. Wholesome food only.\n• Consistent Movement: No exhausting hours of heavy gym work. Keep it consistent with simple walking targets and strength home routines.\n\nTry checking our specific support buttons or booking your free specialist video consultation below!"
          }
        ]);
      }
    }, 450);
  };

  return (
    <>
      {/* Floating Sparkly Help Button */}
      <div className="fixed bottom-36 sm:bottom-28 right-4 sm:right-6 lg:right-8 z-[60] select-none">
        <button
          onClick={() => setIsOpen(!isOpen)}
          id="btn-floating-help"
          className="w-14 h-14 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer relative group border border-slate-700/30"
          title="Trainer Ameya Desk"
        >
          {isOpen ? (
            <X className="w-5 h-5 stroke-[2.5] text-white" />
          ) : (
            <>
              <MessageSquare className="w-5.5 h-5.5 text-orange-400" />
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-green-500"></span>
              </span>
            </>
          )}
        </button>
      </div>

      {/* Floating Chat Panel overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="fixed bottom-[210px] sm:bottom-44 right-4 sm:right-6 lg:right-8 z-[60] w-[92vw] sm:w-[380px] h-[460px] sm:h-[520px] bg-white rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.15)] border border-slate-100 overflow-hidden flex flex-col font-sans"
          >
            {/* Header section styled with sleek Light UI theme */}
            <div className="bg-white p-4 shrink-0 text-slate-800 flex items-center justify-between border-b border-sidebar-border/10 border-slate-100/90 shadow-sm shadow-slate-100/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-500">
                  <Flame className="w-5.5 h-5.5 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black tracking-wider uppercase text-slate-900">COACH AMEYA</span>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-emerald-50 text-emerald-600 text-[9px] font-bold rounded-md border border-emerald-100">
                      <Sparkles className="w-2.5 h-2.5" />
                      ACTIVE COACH
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-green-500 animate-pulse"></span>
                    <span className="text-[10px] text-slate-500 font-bold">1-on-1 Fitness Expert</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-lg bg-slate-50 hover:bg-slate-100 transition flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer border border-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content chat messages wrapper */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/70 scrollbar-none">
              {messages.map((m) => {
                const isUser = m.sender === "user";
                return (
                  <div
                    key={m.id}
                    className={`flex gap-2.5 max-w-[85%] ${
                      isUser ? "ml-auto flex-row-reverse" : "mr-auto"
                    }`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-500 shrink-0">
                        <Flame className="w-4 h-4" />
                      </div>
                    )}
                    <div
                      className={`p-3 rounded-xl text-[12px] leading-relaxed shadow-3xs ${
                        isUser
                          ? "bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-tr-none shadow-sm shadow-orange-500/10 font-bold"
                          : "bg-white border border-slate-100 text-slate-800 rounded-tl-none whitespace-pre-line font-medium"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>

            {/* Quick buttons helper tray */}
            <div className="p-3 bg-white border-t border-slate-100 shrink-0">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                Tap to Ask Coach Ameya
              </span>
              <div className="flex gap-2 overflow-x-auto pb-1.5 no-scrollbar scroll-smooth">
                {FAQ_KNOWLEDGE_BASE.map((faq, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectQuestion(faq.question, faq.answer)}
                    className="shrink-0 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 transition border border-slate-200 rounded-lg px-3 py-1.5 text-[10px] font-bold text-slate-700 cursor-pointer shadow-3xs"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input send bar forms */}
            <form
              onSubmit={handleSendMessage}
              className="bg-white p-3 border-t border-slate-100 shrink-0 flex gap-2"
            >
              <input
                type="text"
                placeholder="Ask e.g. 'gym', 'rice', 'thyroid'..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500/50 focus:bg-white font-semibold text-slate-800 placeholder-slate-400"
              />
              <button
                type="submit"
                className="w-8 h-8 rounded-xl bg-orange-600 hover:bg-orange-500 text-white flex items-center justify-center shadow-lg cursor-pointer active:scale-95 transition-all shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
