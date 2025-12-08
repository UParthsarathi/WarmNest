import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { Features } from './components/Features';
import { BiosignalSection } from './components/BiosignalSection';
import { WaitlistForm } from './components/WaitlistForm';
import { Footer } from './components/Footer';
import { ThemeProvider } from './components/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300 selection:bg-brand-500/30 selection:text-brand-800 dark:selection:bg-brand-900 dark:selection:text-brand-100">
        <Navbar />
        <main>
          <Hero />
          <ProblemSection />
          <Features />
          <BiosignalSection />
          <WaitlistForm />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;