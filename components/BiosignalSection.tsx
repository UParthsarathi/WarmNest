import React, { useState } from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, YAxis, CartesianGrid } from 'recharts';
import { Watch, Activity, Zap, Moon, Heart, ChevronRight, X, BookOpen, Fingerprint, Lock } from 'lucide-react';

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
  if (val < 40) return { label: 'Low', color: 'text-teal-600 dark:text-teal-400' };
  if (val < 70) return { label: 'Moderate', color: 'text-yellow-600 dark:text-yellow-400' };
  return { label: 'Elevated', color: 'text-rose-600 dark:text-rose-400' };
};

const CustomDarkTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const hrv = payload[0].payload.hrv;
      const stress = payload[0].payload.stress;
      const stressMeta = getStressLabel(stress);

      return (
        <div className="bg-white/95 dark:bg-[#0f172a]/90 backdrop-blur-xl border border-slate-200 dark:border-white/10 p-4 rounded-xl shadow-2xl min-w-[180px] ring-1 ring-black/5 dark:ring-black/50">
          <p className="text-[10px] text-slate-500 font-mono mb-3 uppercase tracking-wider">T: +{label}00ms</p>
          <div className="space-y-3">
            {/* HRV Metric */}
            <div className="flex justify-between items-center group">
               <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shadow-[0_0_8px_rgba(45,212,191,0.6)] group-hover:scale-125 transition-transform"></span>
                  <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">HRV</span>
               </div>
               <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">{hrv.toFixed(0)}<span className="text-[10px] text-slate-500 dark:text-slate-600 ml-0.5">ms</span></span>
            </div>
            
            {/* Separator */}
            <div className="h-px w-full bg-slate-100 dark:bg-white/5"></div>

            {/* Stress Metric */}
            <div className="flex justify-between items-center group">
               <div className="flex items-center gap-2.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${stressMeta.color.includes('rose') ? 'bg-rose-500' : 'bg-yellow-400'} shadow-sm group-hover:scale-125 transition-transform`}></span>
                  <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">Stress</span>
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

const ScienceModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 dark:bg-slate-950/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      {/* Modal Content */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#0B1221] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up transition-colors duration-300">
        {/* Header */}
        <div className="p-4 md:p-6 border-b border-slate-100 dark:border-white/5 flex justify-between items-center bg-slate-50 dark:bg-white/[0.02]">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-teal-50 dark:bg-teal-500/10 rounded-lg text-teal-600 dark:text-teal-400">
                    <Activity size={20} />
                </div>
                <div>
                    <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white">Clinical Methodology</h3>
                    <p className="text-[10px] md:text-xs text-slate-500 font-mono uppercase tracking-wider">Validation & Sources</p>
                </div>
            </div>
            <button 
                onClick={onClose} 
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-all"
            >
                <X size={20} />
            </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 md:p-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
            <div className="space-y-6 md:space-y-8">
                
                {/* Section 1 */}
                <section>
                    <h4 className="text-teal-600 dark:text-teal-400 font-semibold mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                        <Heart size={16} /> Heart Rate Variability (HRV) Analysis
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4 font-light">
                        WarmNest utilizes the <strong>RMSSD (Root Mean Square of Successive Differences)</strong> method for HRV calculation. This is the clinically accepted standard for short-term evaluation of vagal tone and parasympathetic nervous system activity.
                    </p>
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-white/5 text-xs text-slate-500 dark:text-slate-400 font-mono">
                        Algorithm: Rolling 60s window • Sampling: 12Hz (via Optical Sensor) • Artifact Correction: Kubios-style filter
                    </div>
                </section>

                {/* Section 2 */}
                <section>
                    <h4 className="text-brand-600 dark:text-brand-400 font-semibold mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                        <Fingerprint size={16} /> Galvanic Skin Response (GSR)
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4 font-light">
                        For compatible devices (e.g., Oura, specific Fitbits), we analyze electrodermal activity to detect moments of high physiological arousal (Fight or Flight). This data is cross-referenced with HRV to differentiate between "Excitement" (High HRV + High GSR) and "Stress" (Low HRV + High GSR).
                    </p>
                </section>

                {/* Section 3: Privacy */}
                <section>
                    <h4 className="text-slate-800 dark:text-slate-200 font-semibold mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                        <Lock size={16} /> Data Privacy & Processing
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-light">
                        Raw biosignal data is processed locally on the user's device (Edge Computing) whenever possible. Only anonymized, aggregated trend data is synchronized to the therapist dashboard, ensuring compliance with GDPR and HIPAA standards.
                    </p>
                </section>

                {/* Citations */}
                <div className="pt-6 border-t border-slate-100 dark:border-white/5">
                    <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <BookOpen size={12} /> Key References
                    </h5>
                    <ul className="space-y-3">
                        {[
                            "Shaffer, F., & Ginsberg, J. P. (2017). An Overview of Heart Rate Variability Metrics and Norms. Frontiers in Public Health.",
                            "Porges, S. W. (2011). The Polyvagal Theory: Neurophysiological Foundations of Emotions, Attachment, Communication, and Self-regulation.",
                            "Kim, H. G., et al. (2018). Stress and Heart Rate Variability: A Meta-Analysis and Review of the Literature."
                        ].map((ref, i) => (
                            <li key={i} className="text-[11px] text-slate-500 pl-3 border-l-2 border-slate-200 dark:border-slate-700">
                                {ref}
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] flex justify-end">
             <button 
                onClick={onClose}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-teal-900/20"
             >
                Close Reference
             </button>
        </div>
      </div>
    </div>
  );
};

export const BiosignalSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="biosignal" className="py-20 md:py-32 bg-white dark:bg-[#050911] text-slate-900 dark:text-white overflow-hidden relative selection:bg-teal-900 selection:text-teal-50 transition-colors duration-500">
      
      <ScienceModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Floating Data Particles */}
      <div className="absolute inset-0 pointer-events-none">
          {/* Create random floating particles */}
          {[...Array(6)].map((_, i) => (
              <div 
                key={i}
                className={`absolute w-1 h-1 bg-teal-400 rounded-full opacity-60 dark:opacity-30 animate-float-slow`}
                style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${i * 1.5}s`,
                    boxShadow: '0 0 10px rgba(45, 212, 191, 0.5)'
                }}
              ></div>
          ))}
      </div>

      {/* Subtle Ambient Light */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] md:w-[1000px] md:h-[1000px] bg-brand-100/50 dark:bg-brand-900/10 rounded-full blur-[80px] md:blur-[150px] pointer-events-none animate-pulse-slow transition-colors duration-500"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] md:w-[800px] md:h-[800px] bg-teal-100/50 dark:bg-teal-900/10 rounded-full blur-[80px] md:blur-[150px] pointer-events-none transition-colors duration-500"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
          
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-teal-500/20 bg-teal-50 dark:bg-teal-500/5 text-teal-600 dark:text-teal-300 text-[10px] font-bold tracking-[0.2em] uppercase mb-6 md:mb-8 shadow-[0_0_15px_rgba(45,212,191,0.1)] transition-colors">
              <Zap size={10} fill="currentColor" />
              <span>Future Intelligence</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 leading-[1.05] tracking-tight text-slate-900 dark:text-white transition-colors">
              Invisible data. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-brand-500">Visible breakthroughs.</span>
            </h2>
            
            <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg mb-8 md:mb-12 leading-relaxed max-w-lg font-light transition-colors">
              Clients can't always articulate how they feel. WarmNest integrates with Apple Watch, Oura, and Garmin to translate raw physiological signals into actionable clinical insights.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 md:mb-10">
              {[
                { label: "HRV Fluctuations", icon: Heart, desc: "Nervous system regulation" },
                { label: "Sleep Architecture", icon: Moon, desc: "REM cycles & mood correlation" },
                { label: "Stress Index", icon: Activity, desc: "Real-time autonomic balance" },
                { label: "Burnout Warning", icon: Zap, desc: "Predictive exhaustion alerts" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start p-4 rounded-2xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] hover:bg-white dark:hover:bg-white/[0.05] transition-colors group cursor-default hover:scale-[1.02] duration-300 shadow-sm dark:shadow-none">
                  <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400 mr-4 group-hover:text-teal-500 dark:group-hover:text-teal-300 transition-colors">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">{item.label}</h4>
                    <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button 
                onClick={() => setIsModalOpen(true)}
                className="group text-sm font-medium text-teal-600 dark:text-teal-400 hover:text-teal-500 dark:hover:text-teal-300 flex items-center transition-all px-4 py-2 -ml-4 rounded-lg hover:bg-slate-50 dark:hover:bg-white/5"
            >
              Explore the science <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Futuristic Chart Interface - Keep Dark even in Light Mode for contrast or adapt? Let's Adapt. */}
          <div className="order-1 lg:order-2 animate-float">
            <div className="bg-slate-900 dark:bg-[#0B1221] border border-white/10 dark:border-white/5 rounded-2xl md:rounded-[2.5rem] p-6 md:p-8 shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-teal-500/5 to-transparent pointer-events-none"></div>
                
                {/* Header */}
                <div className="flex justify-between items-center mb-8 md:mb-10 relative z-10">
                    <div className="flex items-center space-x-3 md:space-x-4">
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-800/50 flex items-center justify-center border border-white/5 shadow-inner">
                            <Watch size={14} className="text-slate-400 md:w-4 md:h-4" />
                        </div>
                        <div>
                            <h3 className="text-xs md:text-sm font-semibold text-slate-200">Subject: 042</h3>
                            <p className="text-[10px] text-slate-500 font-mono tracking-wider flex items-center gap-1.5 mt-0.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
                                LIVE SYNC
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2 px-2 md:px-3 py-1 md:py-1.5 bg-rose-500/10 border border-rose-500/20 rounded-full text-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.1)]">
                        <Activity size={10} className="md:w-3 md:h-3" />
                        <span className="text-[9px] md:text-[10px] font-bold tracking-wider">ELEVATED</span>
                    </div>
                </div>

                {/* Main Viz - Keep charts dark background for high contrast viz even in light mode app */}
                <div className="h-48 md:h-64 w-full mb-8 md:mb-10 relative z-10" style={{ minHeight: '192px' }}>
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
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

                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-3 md:gap-4 relative z-10">
                    {[
                        { label: 'HRV', val: '42', unit: 'ms', color: 'text-teal-400', border: 'hover:border-teal-500/30' },
                        { label: 'Sleep', val: '88', unit: '%', color: 'text-brand-400', border: 'hover:border-brand-500/30' },
                        { label: 'Cortisol', val: 'High', unit: '', color: 'text-rose-400', border: 'hover:border-rose-500/30' }
                    ].map((m, i) => (
                        <div key={i} className={`p-3 md:p-4 rounded-xl md:rounded-2xl bg-slate-900/40 border border-white/5 backdrop-blur-sm transition-colors cursor-default ${m.border}`}>
                            <div className="text-[9px] md:text-[10px] text-slate-500 mb-1 uppercase tracking-wider font-bold">{m.label}</div>
                            <div className={`text-base md:text-xl font-mono ${m.color} font-medium`}>{m.val}<span className="text-[10px] md:text-xs text-slate-600 ml-1">{m.unit}</span></div>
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