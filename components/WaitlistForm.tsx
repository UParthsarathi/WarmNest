import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Check, Star, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export const WaitlistForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Get form data safely
    const form = e.target as HTMLFormElement;
    const formData = {
        full_name: (form.elements.namedItem('name') as HTMLInputElement).value,
        email: (form.elements.namedItem('email') as HTMLInputElement).value,
        practice: (form.elements.namedItem('practice') as HTMLInputElement).value,
        city: (form.elements.namedItem('city') as HTMLInputElement).value,
    };

    try {
      const { error: supabaseError } = await supabase
        .from('waitlist')
        .insert([formData]);

      if (supabaseError) throw supabaseError;

      setSubmitted(true);
    } catch (err: any) {
      console.error('Submission error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="waitlist" className="py-20 md:py-32 bg-slate-50 dark:bg-slate-950 relative overflow-hidden border-t border-slate-200 dark:border-slate-900 transition-colors duration-500">
      
      <div className="max-w-4xl mx-auto md:px-6 lg:px-8 relative z-10">
        <div className="bg-brand-900 dark:bg-black md:rounded-[3rem] p-6 py-12 md:p-20 shadow-2xl shadow-brand-900/20 dark:shadow-black/50 relative overflow-hidden text-white group border border-brand-800/50 dark:border-brand-900/30 transition-colors duration-500">
          
          {/* Background Ambient Glows */}
          <div className="absolute top-0 right-0 -mr-24 -mt-24 w-[400px] h-[400px] bg-brand-600 rounded-full opacity-20 blur-[100px] pointer-events-none animate-pulse-slow"></div>
          <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-[300px] h-[300px] bg-emerald-500 rounded-full opacity-10 blur-[80px] pointer-events-none animate-float-slower"></div>
          
          {/* Geometric Pattern Overlay */}
          <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '32px 32px'}}></div>

          {!submitted ? (
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16 relative z-10 items-center">
              
              {/* Left Column: The Offer */}
              <div className="flex flex-col justify-center text-center md:text-left">
                <div className="inline-flex items-center space-x-1.5 mb-6 mx-auto md:mx-0 text-brand-100 font-bold bg-brand-800/50 px-4 py-1.5 rounded-full w-fit border border-brand-700 backdrop-blur-sm animate-fade-in-up">
                    <Star size={12} fill="currentColor" className="text-brand-400" />
                    <span className="text-[10px] tracking-widest uppercase">Limited Founder Offer</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-[1.1] tracking-tight text-white">
                  Secure your spot as a <br/>
                  <span className="text-brand-400">Founding Therapist.</span>
                </h2>
                <p className="text-brand-100/80 mb-8 md:mb-10 text-base md:text-lg font-light leading-relaxed">
                  Join the waitlist today. Get every WarmNest tool <span className="font-semibold text-white">free for 3 months</span>, and lock in our lowest price forever.
                </p>
                <div className="space-y-4 inline-block text-left mx-auto md:mx-0">
                  {['Early access to AI features', 'Priority support line', 'Roadmap voting rights'].map((item, i) => (
                    <div key={i} className="flex items-center text-white group">
                        <div className="w-6 h-6 rounded-full bg-brand-800 flex items-center justify-center mr-3 border border-brand-700 group-hover:bg-brand-700 transition-colors shrink-0">
                             <Check className="text-brand-400" size={14} strokeWidth={3} />
                        </div>
                        <span className="text-sm md:text-base font-medium text-brand-50">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: The Form - Solid White Card */}
              <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 md:p-8 shadow-2xl animate-fade-in-up delay-100 relative">
                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                  <div>
                    <label htmlFor="name" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Full Name</label>
                    <input required type="text" name="name" id="name" disabled={isLoading} className="w-full px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-slate-50 dark:bg-slate-950 hover:bg-white dark:hover:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 font-medium text-base disabled:opacity-50 disabled:cursor-not-allowed" placeholder="Dr. Sarah Jenkins" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Work Email</label>
                    <input required type="email" name="email" id="email" disabled={isLoading} className="w-full px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-slate-50 dark:bg-slate-950 hover:bg-white dark:hover:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 font-medium text-base disabled:opacity-50 disabled:cursor-not-allowed" placeholder="sarah@clinic.com" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                      <div>
                          <label htmlFor="practice" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Practice</label>
                          <input required type="text" name="practice" id="practice" disabled={isLoading} className="w-full px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-slate-50 dark:bg-slate-950 hover:bg-white dark:hover:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 font-medium text-base disabled:opacity-50 disabled:cursor-not-allowed" placeholder="Name" />
                      </div>
                      <div>
                          <label htmlFor="city" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">City</label>
                          <input required type="text" name="city" id="city" disabled={isLoading} className="w-full px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-slate-50 dark:bg-slate-950 hover:bg-white dark:hover:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 font-medium text-base disabled:opacity-50 disabled:cursor-not-allowed" placeholder="City" />
                      </div>
                  </div>
                  
                  {error && (
                    <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
                        <AlertCircle size={14} />
                        {error}
                    </div>
                  )}

                  <div className="pt-2">
                    <Button fullWidth size="lg" type="submit" disabled={isLoading} className="bg-brand-600 hover:bg-brand-500 text-white border-transparent font-bold h-12 md:h-14 rounded-xl shadow-lg shadow-brand-600/20 text-base md:text-lg disabled:opacity-80 disabled:cursor-wait">
                        {isLoading ? (
                            <span className="flex items-center gap-2">
                                <Loader2 size={18} className="animate-spin" /> Joining...
                            </span>
                        ) : (
                            <span className="flex items-center gap-2 justify-center w-full">
                                Join Waitlist <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                        )}
                    </Button>
                  </div>

                  <p className="text-center text-[11px] text-slate-400 font-medium">
                    No credit card required. Unsubscribe anytime.
                  </p>
                </form>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 md:py-20 relative z-10 flex flex-col items-center justify-center h-full min-h-[300px] md:min-h-[400px] animate-fade-in-up">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-brand-800 rounded-full flex items-center justify-center mb-6 md:mb-8 animate-bounce-slow border-4 border-brand-700 shadow-xl">
                <Check className="text-white w-10 h-10 md:w-12 md:h-12" strokeWidth={4} />
              </div>
              <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 md:mb-6 tracking-tight">Welcome, Founder.</h3>
              <p className="text-brand-100 mb-8 md:mb-10 max-w-lg mx-auto text-lg md:text-xl font-light leading-relaxed">
                We've reserved your spot. Keep an eye on your inbox for your exclusive onboarding invitation.
              </p>
              <Button variant="white" onClick={() => setSubmitted(false)} className="px-8 border-transparent bg-white text-brand-900 hover:bg-brand-50 font-semibold shadow-lg">
                Register a Colleague
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};