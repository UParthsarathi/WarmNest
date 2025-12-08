import React from 'react';
import { Mic, Users, Video, Brain, CreditCard, LayoutDashboard, Calendar, FileText, Smartphone, Circle, Square } from 'lucide-react';

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-slate-50 dark:bg-slate-950 overflow-hidden relative transition-colors duration-500">
      
      {/* Floating Background Geometry */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-[10%] left-[5%] text-slate-200 dark:text-slate-900 opacity-80 animate-spin-slow">
            <Square size={120} strokeWidth={0.5} />
        </div>
        <div className="absolute bottom-[20%] right-[5%] text-slate-200 dark:text-slate-900 opacity-60 animate-float-slower">
            <Circle size={150} fill="currentColor" className="text-slate-100 dark:text-slate-900" />
        </div>
        <div className="absolute top-[40%] right-[30%] w-4 h-4 bg-brand-200 dark:bg-brand-900 rounded-full opacity-40 animate-float"></div>
        <div className="absolute bottom-[10%] left-[20%] w-6 h-6 border-2 border-slate-200 dark:border-slate-800 rounded opacity-50 animate-float-reverse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-12 md:mb-20 md:text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight transition-colors">One clinical operating system.</h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 font-light transition-colors">WarmNest replaces the 5-7 disconnected tools you currently use with a single, harmonious toolkit designed for modern care.</p>
        </div>

        {/* Adaptive Layout: Horizontal Swipe on Mobile, Grid on Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 md:grid md:grid-cols-3 md:grid-rows-auto md:gap-6 hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
          
          {/* Feature 1: Session Intelligence */}
          <div className="min-w-[85vw] md:min-w-0 snap-center md:col-span-2 bg-white dark:bg-slate-900 rounded-2xl md:rounded-[2rem] p-6 md:p-12 transition-all hover:bg-slate-50 dark:hover:bg-slate-800/80 relative overflow-hidden group border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:-translate-y-1 hover:shadow-2xl shadow-slate-200/50 dark:shadow-slate-950/50 duration-300">
            <div className="absolute -right-10 -top-10 text-slate-50 dark:text-slate-800/50 group-hover:text-slate-100 dark:group-hover:text-slate-800 transition-colors pointer-events-none animate-float-delayed">
                <Brain size={200} strokeWidth={0.5} />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white dark:bg-slate-950 shadow-sm flex items-center justify-center text-brand-600 dark:text-brand-500 mb-6 md:mb-8 border border-slate-100 dark:border-slate-800 animate-float">
                <Mic size={24} className="md:w-7 md:h-7" />
              </div>
              <h3 className="text-xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3 md:mb-4 transition-colors">Smart Session Intelligence</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 md:mb-8 max-w-md text-base md:text-lg leading-relaxed font-light transition-colors">Document sessions with zero admin burden. Our AI securely transcribes and structures notes into clinical formats (SOAP, DAP) instantly.</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                {['Voice-to-text', 'HIPAA Encrypted', 'Auto-Summaries', 'Browser Extension'].map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-slate-600 dark:text-slate-300 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-500 mr-3 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                        {item}
                    </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Feature 2: Teletherapy - Stays dark-ish in light mode for video feel */}
          <div className="min-w-[85vw] md:min-w-0 snap-center md:col-span-1 md:row-span-2 bg-slate-900 dark:bg-[#020617] rounded-2xl md:rounded-[2rem] p-6 md:p-10 text-white flex flex-col justify-between relative overflow-hidden group shadow-xl shadow-slate-300/50 dark:shadow-black/50 hover:-translate-y-1 transition-transform duration-300 border border-slate-800">
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-slate-800/50 to-black pointer-events-none"></div>
             
             {/* Floating Background Element inside Card */}
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl animate-pulse-slow pointer-events-none"></div>

             <div className="relative z-10">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white mb-6 md:mb-8 backdrop-blur-md border border-white/10 animate-float-reverse">
                    <Video size={24} className="md:w-7 md:h-7" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Teletherapy Workspace</h3>
                <p className="text-slate-400 mb-6 md:mb-8 text-sm leading-relaxed font-light">
                    Secure, high-quality video built for therapy. No downloads required for clients. Lowest commission rates in the industry.
                </p>
                
                {/* Visualizing Earnings */}
                <div className="bg-white/5 rounded-xl md:rounded-2xl p-4 md:p-5 border border-white/10 backdrop-blur-sm animate-float-delayed">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Earnings</span>
                        <span className="text-[10px] text-emerald-400 font-bold bg-emerald-400/10 px-2 py-0.5 rounded-full">+15% vs others</span>
                    </div>
                    <div className="text-2xl md:text-3xl font-mono font-medium tracking-tight">$142.50</div>
                    <div className="text-[10px] text-slate-500 mt-1">Net per session (avg)</div>
                </div>
             </div>
             
             <div className="relative z-10 mt-6 md:mt-8 pt-6 md:pt-8 border-t border-white/10">
                 <div className="flex items-center space-x-3 text-sm text-slate-300">
                    <Smartphone size={18} />
                    <span>Works on all devices</span>
                 </div>
             </div>
          </div>

          {/* Feature 3: Client Hub */}
          <div className="min-w-[70vw] md:min-w-0 snap-center bg-white dark:bg-slate-900 rounded-2xl md:rounded-[2rem] p-6 md:p-10 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:bg-slate-50 dark:hover:bg-slate-800 transition-all hover:-translate-y-1">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-500 dark:text-blue-400 mb-4 md:mb-6 border border-blue-100 dark:border-blue-900/30 animate-float-slower">
              <Users size={20} className="md:w-6 md:h-6" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-2 md:mb-3 transition-colors">Client Hub</h3>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-light transition-colors">
              Global timezone scheduling, intake forms, and risk flags in one command center.
            </p>
          </div>

          {/* Feature 4: Billing */}
          <div className="min-w-[70vw] md:min-w-0 snap-center bg-white dark:bg-slate-900 rounded-2xl md:rounded-[2rem] p-6 md:p-10 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:bg-slate-50 dark:hover:bg-slate-800 transition-all hover:-translate-y-1">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500 dark:text-orange-400 mb-4 md:mb-6 border border-orange-100 dark:border-orange-900/30 animate-float-reverse-slow">
              <CreditCard size={20} className="md:w-6 md:h-6" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-2 md:mb-3 transition-colors">Auto-Billing</h3>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-light transition-colors">
              Invoices generated and sent automatically. Handle international payments seamlessly.
            </p>
          </div>

           {/* Feature 5: Check-ins */}
           <div className="min-w-[85vw] md:min-w-0 snap-center md:col-span-2 bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 rounded-2xl md:rounded-[2rem] p-6 md:p-12 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 flex flex-col md:flex-row items-center gap-8 md:gap-12 overflow-hidden relative">
            <div className="flex-1 z-10">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-white dark:bg-slate-950 shadow-sm flex items-center justify-center text-brand-600 dark:text-brand-500 mb-4 md:mb-6 border border-slate-100 dark:border-slate-800 animate-float">
                    <LayoutDashboard size={20} className="md:w-6 md:h-6" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3 transition-colors">Automated Client Check-ins</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md font-light text-sm md:text-base transition-colors">
                    Get visibility between sessions. Clients log mood, gratitude, and triggers via our app. You see the trends before the session starts.
                </p>
                <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1.5 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-brand-600 dark:text-brand-400 shadow-sm transition-colors">Mood Logs</span>
                    <span className="px-3 py-1.5 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-brand-600 dark:text-brand-400 shadow-sm transition-colors">Thought Diary</span>
                </div>
            </div>
            {/* Abstract Graphic */}
            <div className="w-full md:w-5/12 relative hidden sm:block animate-float-delayed">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-slate-950 via-transparent to-transparent z-10 transition-colors duration-500"></div>
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800 p-5 transform rotate-3 hover:rotate-0 transition-all duration-500">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wide">Weekly Mood</span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500">Last 7 Days</span>
                    </div>
                    <div className="flex items-end space-x-2 h-24">
                        {[40, 60, 45, 70, 80, 50, 65].map((h, i) => (
                            <div key={i} style={{height: `${h}%`}} className={`flex-1 rounded-t-sm transition-all duration-1000 ${i > 4 ? 'bg-brand-500' : 'bg-brand-200 dark:bg-brand-800/50'}`}></div>
                        ))}
                    </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};