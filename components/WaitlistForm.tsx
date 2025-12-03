import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Check, Star, ArrowRight } from 'lucide-react';

export const WaitlistForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 800);
  };

  return (
    <section id="waitlist" className="py-32 bg-white relative overflow-hidden border-t border-slate-100">
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-brand-900 rounded-[3rem] p-10 md:p-20 shadow-2xl shadow-brand-900/20 relative overflow-hidden text-white">
          
          {/* Decorative Pattern - More subtle */}
          <div className="absolute top-0 right-0 -mr-24 -mt-24 w-[500px] h-[500px] bg-brand-800 rounded-full opacity-40 blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-[500px] h-[500px] bg-brand-950 rounded-full opacity-60 blur-[100px] pointer-events-none"></div>

          {!submitted ? (
            <div className="grid md:grid-cols-2 gap-16 lg:gap-24 relative z-10">
              
              {/* Left Column: The Offer */}
              <div className="flex flex-col justify-center">
                <div className="inline-flex items-center space-x-1.5 mb-8 text-brand-300 font-semibold bg-brand-950/30 px-3 py-1 rounded-full w-fit border border-brand-800/50">
                    <Star size={12} fill="currentColor" />
                    <span className="text-[10px] tracking-widest uppercase">Limited Founder Offer</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-[1.1] tracking-tight">
                  Secure your spot as a <br/>
                  <span className="text-brand-400">Founding Therapist.</span>
                </h2>
                <p className="text-brand-100/80 mb-10 text-lg font-light leading-relaxed">
                  Join the waitlist today. Get every WarmNest tool <span className="font-semibold text-white">free for 3 months</span>, and lock in our lowest price forever.
                </p>
                <div className="space-y-4">
                  {['Early access to AI features', 'Priority support line', 'Roadmap voting rights'].map((item, i) => (
                    <div key={i} className="flex items-center text-brand-50 group">
                        <div className="w-6 h-6 rounded-full bg-brand-800/50 flex items-center justify-center mr-4 border border-brand-700/50 group-hover:bg-brand-700 transition-colors">
                             <Check className="text-brand-400" size={14} />
                        </div>
                        <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: The Form - Cleaner Inputs */}
              <div className="bg-white rounded-[2rem] p-8 md:p-10 text-slate-900 shadow-xl">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
                    <input required type="text" id="name" className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all bg-white hover:border-slate-300 text-slate-900 placeholder:text-slate-300 font-medium" placeholder="Dr. Sarah Jenkins" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Work Email</label>
                    <input required type="email" id="email" className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all bg-white hover:border-slate-300 text-slate-900 placeholder:text-slate-300 font-medium" placeholder="sarah@clinic.com" />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                      <div>
                          <label htmlFor="practice" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Practice</label>
                          <input required type="text" id="practice" className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all bg-white hover:border-slate-300 text-slate-900 placeholder:text-slate-300 font-medium" placeholder="Name" />
                      </div>
                      <div>
                          <label htmlFor="city" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">City</label>
                          <input required type="text" id="city" className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all bg-white hover:border-slate-300 text-slate-900 placeholder:text-slate-300 font-medium" placeholder="City" />
                      </div>
                  </div>
                  
                  <Button variant="primary" fullWidth size="lg" type="submit" className="mt-4 bg-brand-600 hover:bg-brand-700 text-white font-bold h-14 rounded-xl shadow-lg shadow-brand-600/20">
                    Join Waitlist <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <p className="text-center text-[10px] text-slate-400 mt-6 font-medium">
                    No credit card required. Unsubscribe anytime.
                  </p>
                </form>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 relative z-10 flex flex-col items-center justify-center h-full min-h-[400px]">
              <div className="w-24 h-24 bg-brand-800/50 rounded-full flex items-center justify-center mb-8 animate-bounce-slow border-4 border-brand-500/30 ring-4 ring-brand-900/50">
                <Check className="text-brand-400 w-12 h-12" strokeWidth={3} />
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Welcome, Founding Member.</h3>
              <p className="text-brand-100 mb-10 max-w-lg mx-auto text-xl font-light">
                We've reserved your spot. Keep an eye on your inbox for your exclusive onboarding invitation.
              </p>
              <Button variant="white" onClick={() => setSubmitted(false)} className="px-8">
                Register a Colleague
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};