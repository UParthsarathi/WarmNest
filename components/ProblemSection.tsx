import React from 'react';
import { EyeOff, Layers, Activity, CreditCard, Clock, BluetoothOff, AlertTriangle, HelpCircle } from 'lucide-react';

const problems = [
  {
    icon: EyeOff,
    title: "Blind Spots",
    text: "45-minute sessions leave you blind to the client's reality for the rest of the week."
  },
  {
    icon: Layers,
    title: "Fragmented Tools",
    text: "Notes in one app, video in another, billing in a third. Your admin time is unpaid time."
  },
  {
    icon: Activity,
    title: "No Emotional Data",
    text: "Zero visibility into daily emotional states, relying solely on client memory."
  },
  {
    icon: CreditCard,
    title: "High Commissions",
    text: "Existing platforms take aggressively high cuts of your hard-earned session fees."
  },
  {
    icon: Clock,
    title: "Timezone Chaos",
    text: "Managing international clients involves constant scheduling friction and math."
  },
  {
    icon: BluetoothOff,
    title: "Useless Wearable Data",
    text: "Smartwatches generate data, but it's raw and clinically unusable for therapy."
  }
];

export const ProblemSection: React.FC = () => {
  return (
    <section id="problem" className="py-20 md:py-32 bg-white dark:bg-slate-900/30 relative overflow-hidden border-y border-slate-100 dark:border-white/5 transition-colors duration-500">
      
      {/* Background Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-20 left-10 text-slate-100 dark:text-slate-800 opacity-80 dark:opacity-50 animate-float-slow">
            <AlertTriangle size={64} strokeWidth={1} />
        </div>
        <div className="absolute bottom-40 right-10 text-slate-100 dark:text-slate-800 opacity-80 dark:opacity-50 animate-float-reverse-slow">
            <HelpCircle size={80} strokeWidth={1} />
        </div>
        <div className="absolute top-1/3 right-[20%] w-32 h-32 border-2 border-slate-100 dark:border-slate-800 rounded-full opacity-60 dark:opacity-30 animate-float-delayed"></div>
        <div className="absolute bottom-20 left-[30%] w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-lg rotate-12 opacity-60 dark:opacity-40 animate-float-slower"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="text-xs font-bold text-brand-600 dark:text-brand-500 uppercase tracking-[0.2em] mb-4">The Challenge</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight transition-colors">Therapy has evolved.<br/>Your tools haven't.</h3>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light transition-colors">
            Therapists are working with limited data, scattered tools, and administrative bloat. 
            WarmNest solves the core friction points of modern practice.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12 md:gap-y-16">
          {problems.map((problem, index) => (
            <div key={index} className="flex flex-col items-start group relative">
              <div className="mb-4 md:mb-6 p-0 transition-transform duration-300 group-hover:-translate-y-1">
                <problem.icon size={28} className="md:w-8 md:h-8 text-slate-400 dark:text-slate-500 group-hover:text-brand-600 dark:group-hover:text-brand-500 transition-colors duration-300" strokeWidth={1.5} />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-200 mb-2 md:mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {problem.title}
              </h4>
              <p className="text-slate-600 dark:text-slate-500 leading-relaxed text-sm md:text-base font-light">
                {problem.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};