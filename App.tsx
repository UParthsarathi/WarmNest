import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { Features } from './components/Features';
import { BiosignalSection } from './components/BiosignalSection';
import { WaitlistForm } from './components/WaitlistForm';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-brand-200 selection:text-brand-900">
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
  );
}

export default App;