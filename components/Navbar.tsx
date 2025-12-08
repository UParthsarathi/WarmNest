import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { Button } from './ui/Button';
import { useTheme } from './ThemeContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({top: y, behavior: 'smooth'});
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b ${
          isScrolled || mobileMenuOpen 
            ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-slate-200/60 dark:border-white/5 shadow-sm py-3' 
            : 'bg-transparent border-transparent py-5 md:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo Wordmark */}
            <div 
              className="flex items-center cursor-pointer group" 
              onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
            >
              <span className="text-2xl md:text-3xl font-bold tracking-tighter text-slate-900 dark:text-white group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
                Warm<span className="text-brand-600 dark:text-brand-500">Nest</span>
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <button onClick={() => scrollToSection('features')} className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Toolkit</button>
              <button onClick={() => scrollToSection('biosignal')} className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Intelligence</button>
              <button onClick={() => scrollToSection('problem')} className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Why Us</button>
              
              {/* Theme Toggle */}
              <button 
                onClick={toggleTheme} 
                className="p-2 rounded-full text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle Theme"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>

              <div className="pl-2">
                <Button variant="primary" size="sm" onClick={() => scrollToSection('waitlist')} className="shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40 transition-all duration-300">
                  Join Waitlist
                </Button>
              </div>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden flex items-center gap-4">
              <button 
                onClick={toggleTheme} 
                className="p-2 text-slate-600 dark:text-slate-400 transition-colors"
              >
                {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
              </button>

              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                className="p-2 -mr-2 text-slate-900 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors active:scale-95 duration-200"
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-3xl transform transition-transform duration-500 ease-in-out md:hidden flex flex-col pt-28 px-6 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col space-y-6">
            <button onClick={() => scrollToSection('features')} className="text-left text-xl font-bold text-slate-900 dark:text-white pb-4 border-b border-slate-200 dark:border-slate-800 flex justify-between group">
              Toolkit <span className="text-slate-400 group-hover:text-brand-600 transition-colors">→</span>
            </button>
            <button onClick={() => scrollToSection('biosignal')} className="text-left text-xl font-bold text-slate-900 dark:text-white pb-4 border-b border-slate-200 dark:border-slate-800 flex justify-between group">
              Intelligence <span className="text-slate-400 group-hover:text-brand-600 transition-colors">→</span>
            </button>
            <button onClick={() => scrollToSection('problem')} className="text-left text-xl font-bold text-slate-900 dark:text-white pb-4 border-b border-slate-200 dark:border-slate-800 flex justify-between group">
              Why Us <span className="text-slate-400 group-hover:text-brand-600 transition-colors">→</span>
            </button>
          </div>
          <div className="mt-auto mb-10 space-y-4">
             <Button variant="primary" fullWidth size="lg" onClick={() => scrollToSection('waitlist')} className="bg-brand-600 text-base font-semibold py-3.5 shadow-xl shadow-brand-500/20">
                Join Founding Waitlist
             </Button>
             <p className="text-center text-xs text-slate-500 font-medium mt-4">No credit card required</p>
          </div>
      </div>
    </>
  );
};