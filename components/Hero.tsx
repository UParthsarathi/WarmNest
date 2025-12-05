import React from 'react';
import { Button } from './ui/Button';
import { BarChart, Bar, Cell, ResponsiveContainer, Tooltip, XAxis, ReferenceLine } from 'recharts';
import { ShieldCheck, Mic, ArrowRight, Wifi, MessageSquare, Activity, Info, AudioLines, Zap, Star } from 'lucide-react';

// Data simulating Vocal Biomarkers (not just raw audio)
// Value = Emotional Intensity (0-100)
// Variance = Vocal range/inflection (Clinical indicator of affect)
const voiceData = [
  { time: '00', val: 15, variance: 'Flat', label: 'Listening' },
  { time: '01', val: 12, variance: 'Flat', label: 'Listening' },
  { time: '02', val: 18, variance: 'Flat', label: 'Listening' },
  { time: '03', val: 10, variance: 'Flat', label: 'Listening' },
  { time: '04', val: 45, variance: 'Normal', label: 'Speaking' },
  { time: '05', val: 55, variance: 'Normal', label: 'Speaking' },
  { time: '06', val: 48, variance: 'Normal', label: 'Speaking' },
  { time: '07', val: 52, variance: 'Normal', label: 'Speaking' },
  { time: '08', val: 30, variance: 'Pause', label: 'Pause' },
  { time: '09', val: 65, variance: 'Elevated', label: 'Elevated' },
  { time: '10', val: 85, variance: 'High', label: 'Elevated' }, // Spike
  { time: '11', val: 92, variance: 'Pressured', label: 'Elevated' }, // Peak
  { time: '12', val: 75, variance: 'High', label: 'Elevated' },
  { time: '13', val: 50, variance: 'Normal', label: 'Speaking' },
  { time: '14', val: 25, variance: 'Flat', label: 'Listening' },
  { time: '15', val: 20, variance: 'Flat', label: 'Listening' },
  { time: '16', val: 15, variance: 'Flat', label: 'Listening' },
  { time: '17', val: 45, variance: 'Normal', label: 'Speaking' },
  { time: '18', val: 50, variance: 'Normal', label: 'Speaking' },
  { time: '19', val: 40, variance: 'Normal', label: 'Speaking' },
  { time: '20', val: 15, variance: 'Flat', label: 'Listening' },
  { time: '21', val: 10, variance: 'Flat', label: 'Listening' },
  { time: '22', val: 55, variance: 'Normal', label: 'Speaking' },
  { time: '23', val: 60, variance: 'Normal', label: 'Speaking' },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const dataPoint = payload[0].payload;
    const isHigh = dataPoint.val > 70;
    
    return (
      <div className="bg-white/95 backdrop-blur-md p-3 border border-slate-100 shadow-xl rounded-xl text-xs ring-1 ring-slate-900/5 min-w-[160px]">
        <div className="flex items-center gap-2 mb-2 border-b border-slate-100 pb-2">
            <div className={`w-1.5 h-1.5 rounded-full ${isHigh ? 'bg-amber-500' : 'bg-brand-500'}`}></div>
            <p className="font-semibold text-slate-700">Vocal Biomarkers</p>
        </div>
        
        <div className="space-y-1.5">
            <div className="flex justify-between items-center">
                <span className="text-slate-500">Intensity:</span>
                <span className={`font-mono font-bold ${isHigh ? 'text-amber-500' : 'text-slate-700'}`}>
                    {dataPoint.val}%
                </span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-slate-500">Quality:</span>
                <span className="font-medium text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded text-[10px]">
                    {dataPoint.variance}
                </span>
            </div>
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
    <section className="relative pt-24 pb-20 lg:pt-36 lg:pb-32 overflow-hidden bg-white selection:bg-brand-100 selection:text-brand-900">
      {/* Refined Background Gradients - Subtle & Premium */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[10%] -left-[5%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-brand-50 to-transparent blur-[120px] opacity-70"></div>
        <div className="absolute top-[30%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-50/50 blur-[100px] opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl relative z-10 flex flex-col justify-center">
            
            {/* Header Badge - Aligned Flush Left */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 text-[11px] font-bold tracking-widest uppercase mb-6 hover:border-brand-200 transition-colors cursor-default w-fit">
              <ShieldCheck size={12} className="text-brand-600" />
              <span>HIPAA Compliant • Bank-Grade Security</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.05] mb-6">
              The operating system for <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10 text-brand-600">modern therapy</span>
                {/* Subtle SVG Underline for emphasis */}
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-brand-200 -z-0" viewBox="0 0 100 10" preserveAspectRatio="none">
                   <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" className="opacity-60" />
                </svg>
              </span>.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-500 mb-8 leading-relaxed max-w-lg font-light">
              One secure platform to manage clients, teletherapy, notes, and payments. Stop wrestling with fragmented tools and focus on care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button variant="primary" size="lg" className="shadow-brand-600/20 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all bg-brand-600 hover:bg-brand-700" onClick={scrollToWaitlist}>
                Join Founding Waitlist
              </Button>
              <Button variant="outline" size="lg" onClick={scrollToFeatures} className="border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 group bg-white">
                Watch Demo <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform opacity-50" />
              </Button>
            </div>

            {/* Professional Social Proof - Fixed Avatars */}
            <div className="flex items-center gap-4 pl-1">
              <div className="flex items-center">
                {[
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80",
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80"
                ].map((src, i) => (
                  <img 
                    key={i} 
                    src={src} 
                    alt={`Therapist ${i+1}`} 
                    className={`w-9 h-9 rounded-full border-2 border-white object-cover shadow-sm bg-slate-100 ${i !== 0 ? '-ml-3' : ''}`}
                    style={{ zIndex: 4 - i }}
                  />
                ))}
              </div>
              <div className="flex flex-col justify-center h-9">
                <div className="flex items-center gap-1">
                    <div className="flex gap-0.5 mb-0.5">
                        {[1,2,3,4,5].map(i => <div key={i} className="w-1 h-1 rounded-full bg-brand-500"></div>)}
                    </div>
                 </div>
                <p className="text-xs text-slate-600 leading-none">
                    <span className="font-bold text-slate-900">15+ therapists</span> joined today
                </p>
              </div>
            </div>
          </div>

          {/* Minimalist UI Mockup - The "Voice Intelligence" Dashboard */}
          <div className="relative perspective-1000 mt-12 lg:mt-0">
            {/* Decorative Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-gradient-to-tr from-brand-100/40 via-white/0 to-blue-50/40 rounded-full blur-3xl -z-10"></div>
            
            {/* Main Glass Card */}
            <div className="bg-white/70 backdrop-blur-2xl rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white p-6 md:p-8 relative z-10 animate-float">
              
              {/* Header UI */}
              <div className="flex justify-between items-center mb-8 border-b border-slate-100/50 pb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden shadow-inner relative">
                     <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80" alt="Client" className="w-full h-full object-cover" />
                     {/* Overlay for "Speaking" status */}
                     <div className="absolute inset-0 bg-brand-900/10 flex items-center justify-center">
                        <AudioLines className="text-white drop-shadow-md animate-pulse" size={20} />
                     </div>
                  </div>
                  <div>
                    <div className="text-base font-bold text-slate-900">Michael R.</div>
                    <div className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5 uppercase tracking-wide mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)] animate-pulse"></span>
                      Recording • 00:24:15
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                    <div className="px-3 py-1 rounded-full bg-slate-50 text-slate-600 text-[11px] font-bold tracking-tight border border-slate-200/50 mb-1 flex items-center gap-2">
                        <Mic size={10} className="text-slate-400" />
                        Session 04
                    </div>
                </div>
              </div>

              {/* Chart Area - "Voice Frequency" */}
              <div className="mb-8 relative">
                 <div className="flex items-end justify-between mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Activity size={14} className="text-brand-600" />
                            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Vocal Affect Intensity</div>
                        </div>
                        <div className="text-[11px] text-slate-400 font-light flex items-center gap-1">
                            Source: <span className="font-medium text-slate-600 border-b border-slate-200 border-dotted">Pitch, Tempo & Tone Analysis</span>
                            <Info size={10} className="text-slate-300" />
                        </div>
                    </div>
                 </div>
                <div className="h-40 w-full" style={{ minHeight: '160px' }}>
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <BarChart data={voiceData} barGap={2} barCategoryGap={1}>
                      <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
                      <Bar dataKey="val" radius={[4, 4, 4, 4]}>
                        {voiceData.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.val > 70 ? '#f59e0b' : '#22c55e'} 
                            fillOpacity={entry.val > 70 ? 0.9 : 0.6}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* AI Insight Card - Connected to Voice */}
              <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-100 flex items-start shadow-sm backdrop-blur-sm">
                 <div className="p-2 bg-white rounded-lg text-amber-500 mr-3 shadow-sm border border-slate-100 shrink-0">
                    <Zap size={16} />
                 </div>
                 <div>
                    <div className="flex items-center justify-between w-full mb-1">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Prosody Insight • 24:15</div>
                    </div>
                    <div className="text-sm text-slate-700 leading-relaxed font-medium">
                        <span className="text-amber-600 bg-amber-50 px-1 py-0.5 rounded border border-amber-100/50">Rapid tempo & pitch elevation</span> detected. Correlates with "Family Conflict" topic.
                    </div>
                 </div>
              </div>
            </div>
            
            {/* Floating Status Badge */}
            <div className="absolute -right-6 top-16 bg-white px-4 py-2.5 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-slate-100 flex items-center gap-3 animate-float hidden lg:flex" style={{animationDelay: '1.5s'}}>
               <div className="relative">
                 <Wifi size={16} className="text-brand-600" />
                 <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-500 rounded-full border-2 border-white"></span>
               </div>
               <div>
                   <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Audio Stream</div>
                   <div className="text-xs font-bold text-slate-800">Encrypted</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};