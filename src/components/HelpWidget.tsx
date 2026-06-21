import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Bot, Sparkles, AlertCircle } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
}

const FAQ_KNOWLEDGE_BASE = [
  {
    keywords: ["grocery", "groceries", "exotic", "organic", "expensive", "buy", "market", "items"],
    question: "Do I need to buy expensive, exotic organic grocery lists?",
    answer: "Absolutely not! Fitelo is built 100% on simple, regular, local home-cooked dishes (e.g. roti, paneer, idli, rice, dal, sabzi). Our core philosophy lies in making smart ingredient swaps and portion calibrations rather than forcing restrictive, expensive menus."
  },
  {
    keywords: ["trainer", "gym", "gyms", "local", "personal block", "coach"],
    question: "How is this program different from hiring a local face-to-face gym trainer?",
    answer: "A standard gym trainer focuses almost entirely on the 60 minutes you spend on the gym floor and often pushes high-margin supplements or synthetic fat burners. Fitelo works with you for the remaining 23 hours of the day. We tackle your metabolic rate, continuous circadian habits, stress factors, hormones (PCOS/Thyroid), and custom home-cooked dietary swaps without needing heavy weightlifting."
  },
  {
    keywords: ["workout", "workouts", "exercise", "hours", "training", "sweat", "lift"],
    question: "Do I need to exercise 2+ hours daily like other programs insist?",
    answer: "Not at all! 80% of sustainable fat loss and metabolic recovery happens through nutritional kitchen swaps and active lifestyle adjustments (stabilizing hormones and increasing thermal activity). We only recommend basic walk targets and simple home-friendly movement guides. No expensive gym memberships or exhaustion required."
  },
  {
    keywords: ["brain fog", "fog", "protein", "low carb", "ketosis", "keto", "exhaustion", "carb"],
    question: "Can I follow this if high-protein / low-carb gym diets gave me brain fog?",
    answer: "Yes! Most generic gym plans starve your body of healthy carbohydrates to force short-term fluid weight loss, resulting in mood swings, hair loss, and mental exhaustion. We balance your lifestyle with native rotis, ancient grains, complex carbs, and natural fats so your energy keeps peaking while fat is steadily oxidized."
  },
  {
    keywords: ["supplement", "supplements", "pills", "pill", "tea", "powder", "powders", "protein shake"],
    question: "Will you push performance supplements, pills, or chemical powders?",
    answer: "Absolutely never. We do not sell, endorse, or promote any supplements, pills, fast-burn teas, or chemical powders. Our lifestyle correction maps rely purely on standard, authentic cooking ingredients already present in your custom kitchen cabinet."
  },
  {
    keywords: ["pcos", "pcod", "thyroid", "liver", "bloating", "hormone", "hormones", "tsh"],
    question: "How does Fitelo manage chronic conditions like PCOS and Thyroid?",
    answer: "Our certified nutrition specialists target the root cause of hormonal resistance. By configuring Low-Glycemic Index food alternatives, stabilizing custom micro-nutrients, prioritizing healthy native fats, and tracking continuous stress triggers, we help ease thyroid levels and reverse insulin resistance naturally."
  },
  {
    keywords: ["rice", "potato", "potatoes", "white rice", "roti", "eat", "enjoy"],
    question: "Can I eat white rice or potato while following the program?",
    answer: "Yes, you can! Restricting your absolute favorite foods leads to rapid binging habits. We guide you on custom food timing and precise portion adjustments so you can comfortably enjoy clean rice or potatoes without compromising your active fat oxidation metrics."
  },
  {
    keywords: ["personalize", "lifestyle plan", "personalize lifestyle", "lifestyle", "formula", "plan"],
    question: "Let's personalize your plan - How are custom plans created?",
    answer: "Our customized system utilizes the offline clinical knowledge base formulated over 2 Lakh+ successful Indian transformations. It relies securely on offline variables matching your current activity, height, fat percentage, and custom grocery habits to generate optimal deficit guides and native food swaps. No remote AI systems are query-linked, securing your 100% private data."
  }
];

export default function HelpWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "👋 Hello! Welcome to Fitelo's Helpful Knowledge Companion. I am your 100% offline, privacy-first guide.\n\nType a keyword like 'rice', 'thyroid', 'gym', 'lifestyle plan' or select from the quick questions below to discover our natural, sustainable methods!"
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
            text: "🔍 I scanned our offline knowledge base for your query. For security and accuracy, we rely on 100% local resources! Here is our standard core philosophy:\n\n• We design around home-cooked native dishes (no fancy shopping grids).\n• We completely reject chemical supplements, pills, or fat burners.\n• 80% of transformation depends on smart kitchen swaps instead of gym exhaustion.\n\nTry checking our specific support buttons or booking your free specialist video consultation below!"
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
          title="Fitelo Offline Help Center"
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
                  <Bot className="w-5.5 h-5.5 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold tracking-wider uppercase text-slate-900">Fitelo Guide</span>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-emerald-50 text-emerald-600 text-[9px] font-bold rounded-md border border-emerald-100">
                      <Sparkles className="w-2.5 h-2.5" />
                      PRIVACY FIRST
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-green-500 animate-pulse"></span>
                    <span className="text-[10px] text-slate-500 font-semibold">100% Offline Companion</span>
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
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div
                      className={`p-3 rounded-xl text-[12px] leading-relaxed shadow-3xs ${
                        isUser
                          ? "bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-tr-none shadow-sm shadow-orange-500/10 font-medium"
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
                Quick Assist Questions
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
