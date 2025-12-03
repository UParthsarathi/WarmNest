import React from 'react';
import { ArrowRight, Circle, CheckCircle2 } from 'lucide-react';

const roadmapItems = [
  { title: "Real-time emotional alerts", status: 'active' },
  { title: "Stress prediction models", status: 'active' },
  { title: "Corporate wellness workflows", status: 'upcoming' },
  { title: "AI treatment planning", status: 'upcoming' },
  { title: "Wearable companion device", status: 'future' },
];

export const Roadmap: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Future Roadmap</h2>
          <p className="text-slate-600 mt-2">We are building the future of mental health tech.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-200 hidden md:block"></div>

          <div className="space-y-8">
            {roadmapItems.map((item, index) => (
              <div key={index} className="flex items-center md:pl-12 relative group">
                <div className="absolute left-4 w-4 h-4 -ml-2 rounded-full bg-white border-2 border-brand-500 z-10 hidden md:block group-hover:scale-125 transition-transform"></div>
                <div className={`flex-1 p-6 rounded-xl border transition-all duration-300 ${item.status === 'active' ? 'bg-brand-50 border-brand-200' : 'bg-white border-slate-100 opacity-80'}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-800">{item.title}</h3>
                    {item.status === 'active' ? (
                      <span className="text-xs font-bold text-brand-600 bg-brand-100 px-2 py-1 rounded">IN DEVELOPMENT</span>
                    ) : (
                      <span className="text-xs font-medium text-slate-400">PLANNED</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};