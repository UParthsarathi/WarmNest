import React from 'react';
import { Button } from './ui/Button';
import { AreaChart, Area, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import { ShieldCheck, Activity, Wifi } from 'lucide-react';

// Smoother, more organic data curve
const data = [
  { time: '10:00', val: 40 }, { time: '10:05', val: 45 }, { time: '10:10', val: 35 },
  { time: '10:15', val: 55 }, { time: '10:20', val: 62 }, { time: '10:25', val: 58 },
  { time: '10:30', val: 65 }, { time: '10:35', val: 72 }, { time: '10:40', val: 68 },
  { time: '10:45', val: 75 }, { time: '10:50', val: 82 }, { time: '10:55', val: 78 },
  { time: '11:00', val: 85 }, { time: '11:05', val: 88 }, { time: '11:10', val: 92 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/80 backdrop-blur-md p-3 border border-slate-100 shadow-xl rounded-lg text-xs ring-1 ring-slate-900/5">
        <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse"></div>
            <p className="font-medium text-slate-500">{label}</p>
        </div>
        <div className="flex items-center gap-2">
            <span className="text-slate-400">Engagement:</span>
            <span className="font-mono font-semibold text-brand-600">{payload[0].value}%</span>
        </div>
      </div>
    );
  }
  return null;
};

export const Hero: React.FC = () => {
  const scrollToWaitlist = () => {
    const el = document.getElementById('waitlist');
    if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({top: y, behavior: 'smooth'});
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white selection:bg-brand-100 selection:text-brand-900">
      {/* Refined Background Gradients - Softer and more diffuse */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[10%] -left-[5%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-brand-50/80 to-transparent blur-[120px] opacity-50"></div>
        <div className="absolute top-[30%] right-[0%] w-[50%] h-[50%] rounded-full bg-green-50/80 blur-[100px] opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm text-slate-500 text-[11px] font-bold tracking-widest uppercase mb-8">
              <ShieldCheck size={12} className="text-brand-600" />
              <span>HIPAA Compliant • Bank-Grade Security</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.05] mb-8">
              The operating system for <span className="text-brand-600 relative inline-block">
                modern therapy
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-500 mb-10 leading-relaxed max-w-lg font-light">
              One secure platform to manage clients, teletherapy, notes, and payments. Stop wrestling with fragmented tools and focus on care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" className="shadow-brand-200/50 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all" onClick={scrollToWaitlist}>
                Join Founding Waitlist
              </Button>
              <Button variant="outline" size="lg" className="border-slate-200 text-slate-600 hover:bg-slate-50">
                View Interactive Demo
              </Button>
            </div>

            <div className="mt-10 flex items-center space-x-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-9 h-9 rounded-full border-[3px] border-white bg-slate-100 flex items-center justify-center overflow-hidden shadow-sm">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i*13}`} alt="avatar" className="w-full h-full" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <p className="font-semibold text-slate-900">400+ therapists</p>
                <p className="text-slate-500 text-xs">joined the waitlist this month</p>
              </div>
            </div>
          </div>

          {/* Minimalist UI Mockup */}
          <div className="relative perspective-1000">
            {/* Decorative Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-100/20 rounded-full blur-3xl -z-10"></div>
            
            {/* Main Glass Card */}
            <div className="bg-white/70 backdrop-blur-2xl rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white/60 p-6 relative z-10 transform transition-transform hover:scale-[1.01] duration-700">
              
              {/* Header UI - Simplified */}
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                     <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="John" className="w-full h-full scale-110" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">John Doe</div>
                    <div className="text-[10px] text-slate-500 font-medium flex items-center gap-1.5 uppercase tracking-wide">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_4px_rgba(16,185,129,0.4)]"></span>
                      Live Session
                    </div>
                  </div>
                </div>
                <div className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-tight">
                   00:14:02
                </div>
              </div>

              {/* Chart Area - Clean & Minimal */}
              <div className="mb-6 relative">
                 <div className="absolute top-0 right-0 flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-slate-200"></span>
                    <span className="w-2 h-2 rounded-full bg-slate-200"></span>
                 </div>
                 <div className="mb-2">
                    <div className="text-3xl font-bold text-slate-900 tracking-tight">94%</div>
                    <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Engagement Score</div>
                 </div>
                <div className="h-40 w-full -ml-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22c55e" stopOpacity={0.15}/>
                          <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }} />
                      <Area 
                        type="monotone" 
                        dataKey="val" 
                        stroke="#16a34a" 
                        strokeWidth={2} 
                        fillOpacity={1} 
                        fill="url(#colorVal)" 
                        animationDuration={1500}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Insight Pill */}
              <div className="bg-white/80 rounded-xl p-3 border border-slate-100 flex items-start shadow-sm">
                 <div className="p-1.5 bg-brand-50 rounded-full text-brand-600 mr-3 mt-0.5">
                    <Activity size={14} />
                 </div>
                 <div>
                    <div className="text-xs font-semibold text-slate-800">Breakthrough Moment</div>
                    <div className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                        Tone analysis indicates high cognitive resonance during the last 5 minutes.
                    </div>
                 </div>
              </div>
            </div>
            
            {/* Floating Element - Connection Status */}
            <div className="absolute -right-4 top-10 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg border border-slate-100 flex items-center gap-2 animate-float hidden lg:flex">
               <Wifi size={14} className="text-brand-500" />
               <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wide">Encrypted HD</span>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};