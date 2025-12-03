import React from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, YAxis, CartesianGrid } from 'recharts';
import { Watch, Activity, Zap, Moon, Heart, ChevronRight } from 'lucide-react';

// More granular, realistic biosignal data
const bioData = Array.from({ length: 40 }, (_, i) => {
    const base = 50;
    const noise = Math.random() * 5;
    const wave = Math.sin(i * 0.5) * 20;
    const stressVal = Math.max(20, Math.min(90, 40 + Math.cos(i * 0.3) * 30 + Math.random() * 10));
    return {
        time: i,
        hrv: base + wave + noise,
        stress: stressVal
    };
});

const getStressLabel = (val: number) => {
  if (val < 40) return { label: 'Low', color: 'text-teal-400' };
  if (val < 70) return { label: 'Moderate', color: 'text-yellow-400' };
  return { label: 'Elevated', color: 'text-rose-400' };
};

const CustomDarkTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const hrv = payload[0].payload.hrv;
      const stress = payload[0].payload.stress;
      const stressMeta = getStressLabel(stress);

      return (
        <div className="bg-[#0f172a]/90 backdrop-blur-xl border border-white/10 p-4 rounded-xl shadow-2xl min-w-[180px] ring-1 ring-black/50">
          <p className="text-[10px] text-slate-500 font-mono mb-3 uppercase tracking-wider">T: +{label}00ms</p>
          <div className="space-y-3">
            {/* HRV Metric */}
            <div className="flex justify-between items-center group">
               <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.6)] group-hover:scale-125 transition-transform"></span>
                  <span className="text-xs text-slate-300 font-medium">HRV</span>
               </div>
               <span className="text-sm font-mono font-bold text-white">{hrv.toFixed(0)}<span className="text-[10px] text-slate-600 ml-0.5">ms</span></span>
            </div>
            
            {/* Separator */}
            <div className="h-px w-full bg-white/5"></div>

            {/* Stress Metric */}
            <div className="flex justify-between items-center group">
               <div className="flex items-center gap-2.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${stressMeta.color === 'text-rose-400' ? 'bg-rose-500' : 'bg-yellow-400'} shadow-sm group-hover:scale-125 transition-transform`}></span>
                  <span className="text-xs text-slate-300 font-medium">Stress</span>
               </div>
               <div className="text-right">
                  <div className={`text-xs font-bold ${stressMeta.color}`}>{stressMeta.label}</div>
               </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

export const BiosignalSection: React.FC = () => {
  return (
    <section id="biosignal" className="py-32 bg-[#050911] text-white overflow-hidden relative selection:bg-teal-900 selection:text-teal-50">
      {/* Subtle Ambient Light */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-brand-900/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-teal-900/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-teal-500/20 bg-teal-500/5 text-teal-300 text-[10px] font-bold tracking-[0.2em] uppercase mb-8 shadow-[0_0_15px_rgba(45,212,191,0.1)]">
              <Zap size={10} fill="currentColor" />
              <span>Future Intelligence</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-[1.05] tracking-tight">
              Invisible data. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-brand-400">Visible breakthroughs.</span>
            </h2>
            
            <p className="text-slate-400 text-lg mb-12 leading-relaxed max-w-lg font-light">
              Clients can't always articulate how they feel. WarmNest integrates with Apple Watch, Oura, and Garmin to translate raw physiological signals into actionable clinical insights.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                { label: "HRV Fluctuations", icon: Heart, desc: "Nervous system regulation" },
                { label: "Sleep Architecture", icon: Moon, desc: "REM cycles & mood correlation" },
                { label: "Stress Index", icon: Activity, desc: "Real-time autonomic balance" },
                { label: "Burnout Warning", icon: Zap, desc: "Predictive exhaustion alerts" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors group">
                  <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 mr-4 group-hover:text-teal-300 transition-colors">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-200">{item.label}</h4>
                    <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="group text-sm font-medium text-teal-400 hover:text-teal-300 flex items-center transition-all">
              Explore the science <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Futuristic Chart Interface */}
          <div className="order-1 lg:order-2">
            <div className="bg-[#0B1221] border border-white/5 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-teal-500/5 to-transparent pointer-events-none"></div>
                
                {/* Header */}
                <div className="flex justify-between items-center mb-10 relative z-10">
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center border border-white/5 shadow-inner">
                            <Watch size={16} className="text-slate-400" />
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-slate-200">Subject: 042</h3>
                            <p className="text-[10px] text-slate-500 font-mono tracking-wider flex items-center gap-1.5 mt-0.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
                                LIVE SYNC
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2 px-3 py-1.5 bg-rose-500/10 border border-rose-500/20 rounded-full text-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.1)]">
                        <Activity size={12} />
                        <span className="text-[10px] font-bold tracking-wider">ELEVATED</span>
                    </div>
                </div>

                {/* Main Viz */}
                <div className="h-64 w-full mb-10 relative z-10">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={bioData}>
                        <defs>
                            <linearGradient id="bioGradientStroke" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#2dd4bf" />
                            <stop offset="50%" stopColor="#2dd4bf" />
                            <stop offset="100%" stopColor="#f43f5e" />
                            </linearGradient>
                            <linearGradient id="bioFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2dd4bf" stopOpacity={0.1}/>
                            <stop offset="100%" stopColor="#2dd4bf" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.15} />
                        <YAxis hide domain={[0, 100]} />
                        <Tooltip content={<CustomDarkTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }} />
                        <Area 
                            type="monotone" 
                            dataKey="hrv" 
                            stroke="url(#bioGradientStroke)" 
                            strokeWidth={2} 
                            fill="url(#bioFill)"
                            isAnimationActive={true}
                            animationDuration={3000}
                        />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Metrics Grid - Minimal */}
                <div className="grid grid-cols-3 gap-4 relative z-10">
                    {[
                        { label: 'HRV (Avg)', val: '42', unit: 'ms', color: 'text-teal-400', border: 'hover:border-teal-500/30' },
                        { label: 'Sleep Qual', val: '88', unit: '%', color: 'text-brand-400', border: 'hover:border-brand-500/30' },
                        { label: 'Cortisol', val: 'High', unit: '', color: 'text-rose-400', border: 'hover:border-rose-500/30' }
                    ].map((m, i) => (
                        <div key={i} className={`p-4 rounded-2xl bg-slate-900/40 border border-white/5 backdrop-blur-sm transition-colors cursor-default ${m.border}`}>
                            <div className="text-[10px] text-slate-500 mb-1.5 uppercase tracking-wider font-bold">{m.label}</div>
                            <div className={`text-xl font-mono ${m.color} font-medium`}>{m.val}<span className="text-xs text-slate-600 ml-1">{m.unit}</span></div>
                        </div>
                    ))}
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};