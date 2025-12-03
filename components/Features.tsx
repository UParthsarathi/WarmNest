import React from 'react';
import { Mic, Users, Video, Brain, CreditCard, LayoutDashboard, Calendar, FileText, Smartphone } from 'lucide-react';

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20 md:text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">One clinical operating system.</h2>
          <p className="text-xl text-slate-500 font-light">WarmNest replaces the 5-7 disconnected tools you currently use with a single, harmonious toolkit designed for modern care.</p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-auto gap-6">
          
          {/* Feature 1: Session Intelligence - Large Card */}
          <div className="md:col-span-2 bg-slate-50 rounded-[2rem] p-8 md:p-12 transition-all hover:bg-slate-100/80 relative overflow-hidden group border border-slate-100">
            <div className="absolute -right-10 -top-10 text-slate-200/50 group-hover:text-slate-200 transition-colors">
                <Brain size={200} strokeWidth={0.5} />
            </div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-brand-600 mb-8 border border-slate-100">
                <Mic size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Smart Session Intelligence</h3>
              <p className="text-slate-600 mb-8 max-w-md text-lg leading-relaxed font-light">Document sessions with zero admin burden. Our AI securely transcribes and structures notes into clinical formats (SOAP, DAP) instantly.</p>
              <ul className="grid sm:grid-cols-2 gap-4">
                {['Voice-to-text', 'HIPAA Encrypted', 'Auto-Summaries', 'Browser Extension'].map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-slate-700 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-500 mr-3"></div>
                        {item}
                    </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Feature 2: Teletherapy - Tall Card */}
          <div className="md:col-span-1 md:row-span-2 bg-[#0F172A] rounded-[2rem] p-8 md:p-10 text-white flex flex-col justify-between relative overflow-hidden group shadow-2xl shadow-slate-200">
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-slate-800/50 to-slate-900 pointer-events-none"></div>
             
             <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-8 backdrop-blur-md border border-white/10">
                    <Video size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Teletherapy Workspace</h3>
                <p className="text-slate-400 mb-8 text-sm leading-relaxed font-light">
                    Secure, high-quality video built for therapy. No downloads required for clients. Lowest commission rates in the industry.
                </p>
                
                {/* Visualizing Earnings */}
                <div className="bg-white/5 rounded-2xl p-5 border border-white/10 backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Earnings</span>
                        <span className="text-[10px] text-emerald-400 font-bold bg-emerald-400/10 px-2 py-0.5 rounded-full">+15% vs others</span>
                    </div>
                    <div className="text-3xl font-mono font-medium tracking-tight">$142.50</div>
                    <div className="text-[10px] text-slate-500 mt-1">Net per session (avg)</div>
                </div>
             </div>
             
             <div className="relative z-10 mt-8 pt-8 border-t border-white/10">
                 <div className="flex items-center space-x-3 text-sm text-slate-300">
                    <Smartphone size={18} />
                    <span>Works on all devices</span>
                 </div>
             </div>
          </div>

          {/* Feature 3: Client Hub */}
          <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6 border border-blue-100">
              <Users size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Client Hub</h3>
            <p className="text-slate-500 leading-relaxed font-light">
              Global timezone scheduling, intake forms, and risk flags in one command center.
            </p>
          </div>

          {/* Feature 4: Billing */}
          <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 mb-6 border border-orange-100">
              <CreditCard size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Auto-Billing</h3>
            <p className="text-slate-500 leading-relaxed font-light">
              Invoices generated and sent automatically. Handle international payments seamlessly.
            </p>
          </div>

           {/* Feature 5: Check-ins */}
           <div className="md:col-span-2 bg-gradient-to-br from-brand-50/50 to-white rounded-[2rem] p-8 md:p-12 border border-brand-100/50 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row items-center gap-12 overflow-hidden">
            <div className="flex-1 z-10">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-brand-600 mb-6 border border-brand-50">
                    <LayoutDashboard size={24} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Automated Client Check-ins</h3>
                <p className="text-slate-600 mb-6 max-w-md font-light">
                    Get visibility between sessions. Clients log mood, gratitude, and triggers via our app. You see the trends before the session starts.
                </p>
                <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1.5 bg-white rounded-lg border border-brand-100 text-xs font-semibold text-brand-700 shadow-sm">Mood Logs</span>
                    <span className="px-3 py-1.5 bg-white rounded-lg border border-brand-100 text-xs font-semibold text-brand-700 shadow-sm">Thought Diary</span>
                </div>
            </div>
            {/* Abstract Graphic */}
            <div className="w-full md:w-5/12 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10"></div>
                <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-5 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">Weekly Mood</span>
                        <span className="text-[10px] text-slate-400">Last 7 Days</span>
                    </div>
                    <div className="flex items-end space-x-2 h-24">
                        {[40, 60, 45, 70, 80, 50, 65].map((h, i) => (
                            <div key={i} style={{height: `${h}%`}} className={`flex-1 rounded-t-sm transition-all duration-1000 ${i > 4 ? 'bg-brand-500' : 'bg-brand-200'}`}></div>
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