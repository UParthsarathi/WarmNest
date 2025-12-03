import React from 'react';
import { EyeOff, Layers, Activity, CreditCard, Clock, BluetoothOff } from 'lucide-react';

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
    <section id="problem" className="py-32 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-xs font-bold text-brand-600 uppercase tracking-[0.2em] mb-4">The Challenge</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Therapy has evolved.<br/>Your tools haven't.</h3>
          <p className="text-lg text-slate-500 leading-relaxed font-light">
            Therapists are working with limited data, scattered tools, and administrative bloat. 
            WarmNest solves the core friction points of modern practice.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {problems.map((problem, index) => (
            <div key={index} className="flex flex-col items-start group">
              <div className="mb-6 p-0">
                <problem.icon size={32} className="text-slate-400 group-hover:text-brand-600 transition-colors duration-300" strokeWidth={1.5} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-800 transition-colors">
                {problem.title}
              </h4>
              <p className="text-slate-500 leading-relaxed text-base font-light">
                {problem.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};