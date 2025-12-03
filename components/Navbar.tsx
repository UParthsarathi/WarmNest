import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        // Offset for the fixed header
        const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({top: y, behavior: 'smooth'});
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-sm border-b border-slate-200/50 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              Warm<span className="text-brand-600">Nest</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            <button onClick={() => scrollToSection('features')} className="text-sm font-medium text-slate-600 hover:text-brand-700 transition-colors">Toolkit</button>
            <button onClick={() => scrollToSection('biosignal')} className="text-sm font-medium text-slate-600 hover:text-brand-700 transition-colors">Intelligence</button>
            <button onClick={() => scrollToSection('problem')} className="text-sm font-medium text-slate-600 hover:text-brand-700 transition-colors">Why Us</button>
            <Button variant="primary" size="sm" onClick={() => scrollToSection('waitlist')} className="shadow-brand-500/20 shadow-lg">
              Join Waitlist
            </Button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600 hover:text-slate-900 transition-colors">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl p-6 flex flex-col space-y-4 animate-in slide-in-from-top-2">
          <button onClick={() => scrollToSection('features')} className="text-left text-lg font-medium text-slate-700 p-2">Toolkit</button>
          <button onClick={() => scrollToSection('biosignal')} className="text-left text-lg font-medium text-slate-700 p-2">Intelligence</button>
          <button onClick={() => scrollToSection('problem')} className="text-left text-lg font-medium text-slate-700 p-2">Why Us</button>
          <div className="pt-4">
             <Button variant="primary" fullWidth onClick={() => scrollToSection('waitlist')}>
                Join Waitlist
             </Button>
          </div>
        </div>
      )}
    </nav>
  );
};