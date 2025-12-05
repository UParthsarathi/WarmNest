import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="text-center md:text-left">
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Warm<span className="text-brand-600">Nest</span>
            </span>
            <p className="mt-4 text-slate-500 text-sm max-w-sm leading-relaxed mx-auto md:mx-0">
              Our mission is to make therapists more effective with the right tools, data, and insights. Continuous mental health support, not just a weekly session.
            </p>
          </div>
          
          {/* Removed Platform and Legal columns as requested */}
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <div>
             © {new Date().getFullYear()} WarmNest Health Inc. All rights reserved.
          </div>
          <div className="flex space-x-6">
             {/* Minimal functional legal links if needed, otherwise just text */}
             <span className="hover:text-slate-600 cursor-pointer transition-colors">Privacy</span>
             <span className="hover:text-slate-600 cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};