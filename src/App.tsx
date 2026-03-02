import React, { useState } from 'react';
import { Splash } from './components/Splash';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { EducationAchievements } from './components/EducationAchievements';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {showSplash ? (
        <Splash onComplete={() => setShowSplash(false)} />
      ) : (
        <>
          <AnimatedBackground />
          <Navigation />
          <main className="relative z-10 overflow-hidden">
            <Hero />
            <Experience />
            <Projects />
            <Skills />
            <EducationAchievements />
          </main>
          
          <footer className="relative z-10 py-8 text-center text-slate-500 text-sm border-t border-slate-800/50 bg-slate-950/50 backdrop-blur-sm">
            <p>© {new Date().getFullYear()} Sumit Kumar Sahoo. All rights reserved.</p>
          </footer>
        </>
      )}
    </div>
  );
}
