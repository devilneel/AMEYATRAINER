import React, { useState } from "react";
import { Sparkles, Send, CheckCircle, Phone, Mail, User, MessageSquare } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    goal: "weight-loss",
    message: ""
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate real database or API submission
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        goal: "weight-loss",
        message: ""
      });
    }, 1200);
  };

  return (
    <section id="contact-me" className="w-full bg-white py-8 sm:py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Unified Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-orange-50 text-orange-600 text-xs font-black rounded-full uppercase tracking-wider border border-orange-200/50">
            <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
            Connect With Me
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Start Your <span className="text-orange-500">Transformational Journey</span>
          </h2>
          <p className="text-slate-500 font-semibold text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
            Have questions or ready to commit to a healthier version of yourself? Reach out directly and let's structure your roadmap.
          </p>
        </div>

        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Full Width Form Card */}
          <div className="bg-white border border-slate-150 rounded-3xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(249,115,22,0.03)]">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 animate-bounce">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-black text-slate-900">Message Received!</h3>
                  <p className="text-slate-500 font-semibold text-xs sm:text-sm max-w-sm mx-auto">
                    Thank you. I have received your request and will reach out with a custom dietary assessment within the next 2 hours.
                  </p>
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Contact Fields Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Name */}
                  <div className="space-y-1.55 md:col-span-1">
                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider flex items-center gap-1.5">
                      <User className="w-3 h-3 text-slate-400" /> Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-orange-500 transition"
                    />
                  </div>

                  {/* Primary Weight/Health Goal */}
                  <div className="space-y-1.55 md:col-span-1">
                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider">
                      Primary Fitness/Wellness Goal
                    </label>
                    <select
                      value={formData.goal}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none focus:border-orange-500 transition bg-white"
                    >
                      <option value="weight-loss">Weight Loss & Fat Burn</option>
                      <option value="pcos-pcod">PCOS / PCOD Hormonal Repair</option>
                      <option value="thyroid-diabetes">Thyroid & Diabetes Management</option>
                      <option value="muscle-gain">Muscle Gain & Athletic Toning</option>
                      <option value="general-health">Healthy Habits & Maintenance</option>
                    </select>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.55 md:col-span-1">
                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider flex items-center gap-1.5">
                      <Mail className="w-3 h-3 text-slate-400" /> Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@email.com"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-orange-500 transition"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.55 md:col-span-1">
                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider flex items-center gap-1.5">
                      <Phone className="w-3 h-3 text-slate-400" /> Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +91 99999 88888"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-orange-500 transition"
                    />
                  </div>

                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider flex items-center gap-1.5">
                    <MessageSquare className="w-3 h-3 text-slate-400" /> Tell me about your routine / challenges
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="E.g., I work in IT, sit for 9 hours daily, suffer from thyroid, struggle to find time for long gym workouts..."
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-orange-500 transition resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  id="btn-submit-contact"
                  className="w-full py-4.5 bg-orange-500 text-white font-extrabold text-xs sm:text-sm uppercase tracking-widest rounded-2xl shadow-md hover:bg-orange-600 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? (
                    <span>Submitting request...</span>
                  ) : (
                    <>
                      <span>Begin My Free Consultation</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

              </form>
            )}
          </div>

          {/* Quick Info Sidebar redesigned as a beautiful horizontal row */}
          <div className="bg-orange-50/40 border border-orange-100 rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-center">
            
            {/* Guarantee Column */}
            <div className="space-y-2">
              <h3 className="font-display text-lg font-black text-slate-900">Direct Support</h3>
              <p className="text-slate-500 font-bold text-[11px] sm:text-xs leading-relaxed">
                Skip the generic bots. Your messages map directly to my supervision, ensuring clinical accuracy.
              </p>
            </div>

            {/* Direct Contact Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:col-span-2">
              
              <div className="flex items-center gap-3.5 bg-white border border-orange-100/30 p-4 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] uppercase font-black text-slate-400 tracking-widest leading-none mb-1">CALL / WHATSAPP</p>
                  <p className="text-xs sm:text-sm font-black text-slate-800 leading-none">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 bg-white border border-orange-100/30 p-4 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] uppercase font-black text-slate-400 tracking-widest leading-none mb-1">EMAIL DIRECTLY</p>
                  <p className="text-xs sm:text-sm font-black text-slate-800 leading-none">ameya@ameyafitness.com</p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
