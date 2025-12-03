import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Warm<span className="text-brand-600">Nest</span>
            </span>
            <p className="mt-4 text-slate-500 text-sm max-w-xs leading-relaxed">
              Our mission is to make therapists more effective with the right tools, data, and insights. Continuous mental health support, not just a weekly session.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-brand-600">Features</a></li>
              <li><a href="#" className="hover:text-brand-600">Security</a></li>
              <li><a href="#" className="hover:text-brand-600">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-brand-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-600">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-600">BAA Agreement</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-200 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} WarmNest Health Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};