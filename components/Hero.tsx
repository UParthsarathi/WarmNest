import React from 'react';
import { Button } from './ui/Button';
import { BarChart, Bar, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ShieldCheck, Mic, ArrowRight, Wifi, Activity, Zap } from 'lucide-react';

const voiceData = [
  { time: '00', val: 15 }, { time: '01', val: 12 }, { time: '02', val: 18 }, { time: '03', val: 10 },
  { time: '04', val: 45 }, { time: '05', val: 55 }, { time: '06', val: 48 }, { time: '07', val: 52 },
  { time: '08', val: 30 }, { time: '09', val: 65 }, { time: '10', val: 85 }, { time: '11', val: 92 },
  { time: '12', val: 75 }, { time: '13', val: 50 }, { time: '14', val: 25 }, { time: '15', val: 20 },
  { time: '16', val: 15 }, { time: '17', val: 45 }, { time: '18', val: 50 }, { time: '19', val: 40 },
  { time: '20', val: 15 }, { time: '21', val: 10 }, { time: '22', val: 55 }, { time: '23', val: 60 },
];

const professionalAvatars = [
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&h=100&q=80", 
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80", 
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&h=100&q=80", 
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80"  
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const dataPoint = payload[0].payload;
    const isHigh = dataPoint.val > 70;
    
    return (
      <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl p-3 border border-slate-200 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)] rounded-xl text-xs ring-1 ring-black/5 dark:ring-white/5 min-w-[100px]">
        <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isHigh ? 'bg-amber-500' : 'bg-brand-500'} shadow-sm`}></div>
            <span className={`font-mono font-bold text-sm ${isHigh ? 'text-amber-500' : 'text-slate-700 dark:text-slate-200'}`}>
                {dataPoint.val}%
            </span>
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

  const scrollToFeatures = () => {
    const el = document.getElementById('features');
    if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({top: y, behavior: 'smooth'});
    }
  };

  return (
    <section className="relative pt-32 pb-12 lg:pt-44 lg:pb-32 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      
      {/* Floating Design Elements - Adaptive Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {/* Soft Green Orb */}
        <div className="absolute top-20 left-[10%] w-64 h-64 bg-brand-200/40 dark:bg-brand-500/10 rounded-full blur-[80px] animate-float-slow transition-colors duration-500"></div>
        
        {/* Soft Blue Orb */}
        <div className="absolute bottom-20 right-[5%] w-96 h-96 bg-blue-200/40 dark:bg-blue-500/10 rounded-full blur-[100px] animate-float-reverse-slow transition-colors duration-500"></div>
        
        {/* Floating Geometric Outline */}
        <div className="absolute top-40 right-[15%] opacity-10 animate-float-delayed text-slate-800 dark:text-white">
             <div className="w-16 h-16 border-4 border-current rounded-full"></div>
        </div>

        {/* Floating Pill */}
        <div className="absolute bottom-40 left-[5%] opacity-20 animate-float-slower">
             <div className="w-12 h-24 border-2 border-brand-500/30 dark:border-brand-800 rounded-full rotate-45 bg-gradient-to-b from-brand-100/20 dark:from-brand-900/20 to-transparent"></div>
        </div>
        
        {/* Dot Pattern */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] dark:opacity-[0.05] transition-opacity" 
             style={{backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '40px 40px'}}>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-24 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl relative z-10 flex flex-col justify-center order-1 items-start text-left">
            
            {/* Header Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/60 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-700/60 shadow-sm text-slate-500 dark:text-slate-400 text-[10px] sm:text-[11px] font-bold tracking-widest uppercase mb-6 sm:mb-8 hover:bg-white dark:hover:bg-slate-800 transition-all cursor-default animate-fade-in-up">
              <ShieldCheck size={14} className="text-brand-600 dark:text-brand-500" />
              <span>HIPAA Compliant Platform</span>
            </div>
            
            {/* Adjusted Font Sizes for Mobile */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1] sm:leading-[1.05] mb-5 sm:mb-6 animate-fade-in-up transition-colors duration-300">
              The operating system for <br className="block" />
              <span className="relative whitespace-nowrap text-brand-600 dark:text-brand-500 inline-block mt-1 sm:mt-0">
                modern therapy.
                {/* Highlight */}
                <span className="absolute bottom-1 sm:bottom-2 left-0 w-full h-3 sm:h-4 bg-brand-200/50 dark:bg-brand-500/20 -z-10 -rotate-1 rounded-sm mix-blend-multiply dark:mix-blend-screen blur-[1px]"></span>
              </span>
            </h1>
            
            <p className="text-base sm:text-xl text-slate-600 dark:text-slate-400 mb-8 sm:mb-10 leading-relaxed max-w-lg font-normal animate-fade-in-up delay-100 transition-colors duration-300">
              One secure platform to manage clients, teletherapy, notes, and payments. Stop wrestling with fragmented tools and focus on care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto animate-fade-in-up delay-200 mb-10 lg:mb-12">
              <button 
                onClick={scrollToWaitlist}
                className="group relative w-full sm:w-auto overflow-hidden rounded-xl bg-gradient-to-b from-brand-600 to-brand-700 px-6 py-3.5 sm:px-8 sm:py-4 text-base sm:text-lg font-semibold text-white shadow-[0_4px_14px_rgba(22,163,74,0.4)] dark:shadow-[0_0_20px_rgba(22,163,74,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(22,163,74,0.3)] dark:hover:shadow-[0_0_30px_rgba(22,163,74,0.5)] active:translate-y-0"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Join Founding Waitlist <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
              
              <Button variant="white" size="lg" onClick={scrollToFeatures} className="hidden sm:inline-flex w-full sm:w-auto h-auto py-3.5 sm:py-4 text-base sm:text-lg font-medium rounded-xl">
                View Features
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-4 animate-fade-in-up delay-300">
              <div className="flex items-center -space-x-3">
                {professionalAvatars.map((url, i) => (
                   <div key={i} className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-[3px] border-slate-50 dark:border-slate-950 bg-slate-200 dark:bg-slate-800 shadow-sm overflow-hidden relative z-10 ring-1 ring-black/5 dark:ring-white/10">
                      <img src={url} alt="Professional" className="w-full h-full object-cover" />
                   </div>
                ))}
                 <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-[3px] border-slate-50 dark:border-slate-950 bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-[10px] font-bold text-slate-500 dark:text-slate-400 shadow-sm relative z-0 ring-1 ring-black/5 dark:ring-white/10">
                    +6
                </div>
              </div>
              <div className="text-xs sm:text-sm">
                <p className="font-bold text-slate-800 dark:text-slate-200 transition-colors">10 professionals joined last week</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                    <span className="text-slate-500 dark:text-slate-500 text-[10px] font-medium tracking-wide uppercase transition-colors">Filling up fast</span>
                </div>
              </div>
            </div>
          </div>

          {/* Premium Glass Card Mockup */}
          <div className="relative mt-8 lg:mt-0 order-2 w-full animate-fade-in-up delay-300 mx-auto max-w-[95%] sm:max-w-full">
             {/* Glow Effect Backdrops */}
             <div className="absolute top-[20%] left-[20%] w-[80%] h-[80%] bg-gradient-to-tr from-brand-100/50 via-blue-100/40 to-transparent dark:from-brand-900/30 dark:via-blue-900/20 rounded-full blur-[60px] -z-10 animate-pulse-slow transition-colors duration-500"></div>
             
             {/* The Card Container */}
             <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-2xl rounded-[1.5rem] sm:rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] border border-white/40 dark:border-white/10 p-5 sm:p-8 relative z-10 ring-1 ring-black/5 dark:ring-white/5 animate-float transition-colors duration-500">
                
                {/* Inner Shine for Glass effect */}
                <div className="absolute inset-0 rounded-[1.5rem] sm:rounded-[2rem] border border-white/20 dark:border-white/5 pointer-events-none"></div>

                {/* Card Header */}
                <div className="flex justify-between items-center mb-5 sm:mb-6 border-b border-slate-100 dark:border-white/5 pb-4 sm:pb-5">
                    <div className="flex items-center gap-3 sm:gap-4">
                        <div className="relative">
                            <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-slate-100 dark:bg-slate-800 shadow-lg border border-white/50 dark:border-white/10 overflow-hidden relative">
                                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80" alt="Client" className="w-full h-full object-cover opacity-90" />
                                <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/10 to-transparent"></div>
                            </div>
                            <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-900 p-[2px] sm:p-[3px] rounded-full shadow-sm border border-slate-100 dark:border-slate-800">
                                <div className="bg-brand-500 rounded-full p-0.5 sm:p-1 text-white">
                                    <Mic size={8} className="sm:w-[10px] sm:h-[10px]" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-sm sm:text-lg font-bold text-slate-800 dark:text-slate-100 leading-tight transition-colors">Michael Reynolds</h3>
                            <div className="flex items-center gap-2 mt-0.5 sm:mt-1">
                                <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-rose-500"></span>
                                </span>
                                <span className="text-[9px] sm:text-xs font-bold text-slate-500 tracking-wider uppercase">Recording • 00:24:15</span>
                            </div>
                        </div>
                    </div>
                    {/* Fake Menu Dots */}
                    <div className="flex space-x-1">
                        <div className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                        <div className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                    </div>
                </div>

                {/* Card Body - Chart */}
                <div className="space-y-4 sm:space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 bg-brand-50 dark:bg-brand-900/30 rounded-lg text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-500/20">
                                <Activity size={12} className="sm:w-[14px] sm:h-[14px]" />
                            </div>
                            <span className="text-[10px] sm:text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Vocal Intensity</span>
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-white/5 px-2 py-1 rounded-md border border-slate-200 dark:border-white/5 shadow-sm">AI Active</span>
                    </div>

                    {/* Chart Container */}
                    <div className="h-28 sm:h-40 w-full bg-gradient-to-b from-slate-50/50 to-slate-100/50 dark:from-slate-800/50 dark:to-slate-900/50 rounded-xl border border-slate-200 dark:border-white/5 shadow-inner p-2 sm:p-3 relative overflow-hidden transition-colors duration-500">
                         {/* Grid Lines */}
                        <div className="absolute inset-0 flex flex-col justify-between p-3 opacity-10 pointer-events-none">
                            <div className="w-full h-px bg-slate-900 dark:bg-white"></div>
                            <div className="w-full h-px bg-slate-900 dark:bg-white"></div>
                            <div className="w-full h-px bg-slate-900 dark:bg-white"></div>
                        </div>
                        
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={voiceData} barGap={2}>
                                <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} content={<CustomTooltip />} />
                                <Bar dataKey="val" radius={[3, 3, 3, 3]}>
                                    {voiceData.map((entry, index) => (
                                    <Cell 
                                        key={`cell-${index}`} 
                                        fill={entry.val > 70 ? '#f59e0b' : '#22c55e'} 
                                        fillOpacity={entry.val > 70 ? 1 : 0.7}
                                    />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Insight Bubble */}
                    <div className="relative group cursor-pointer animate-float-delayed">
                        <div className="absolute inset-0 bg-amber-500/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative bg-white/60 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-white/40 dark:border-white/10 shadow-lg flex items-start gap-3 transition-transform duration-300 hover:scale-[1.02]">
                            <div className="bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-500 p-1.5 sm:p-2 rounded-lg shrink-0 border border-amber-200 dark:border-amber-500/20">
                                <Zap size={14} className="sm:w-[16px] sm:h-[16px]" fill="currentColor" />
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-1">
                                    <p className="text-[9px] sm:text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Real-time Insight</p>
                                    <span className="text-[9px] text-amber-600 dark:text-amber-500 font-bold bg-amber-50 dark:bg-amber-500/10 px-1.5 rounded border border-amber-200 dark:border-amber-500/20">NEW</span>
                                </div>
                                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                                    Rapid speech tempo detected. Correlates with <span className="text-amber-600 dark:text-amber-500 font-bold border-b border-amber-500/30">Family Conflict</span> topic.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
             </div>

             {/* Floating Connectivity Badge */}
             <div className="hidden lg:flex absolute -right-6 top-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl pl-3 pr-5 py-3 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)] border border-white/50 dark:border-white/10 items-center gap-3 animate-float-reverse ring-1 ring-black/5 dark:ring-white/5 transition-colors duration-500">
                 <div className="bg-emerald-50 dark:bg-emerald-500/10 p-2 rounded-full text-emerald-600 dark:text-emerald-500 relative">
                    <Wifi size={16} />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                 </div>
                 <div>
                     <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Status</div>
                     <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Encrypted</div>
                 </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};