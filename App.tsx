import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Settings2, Monitor, Laptop, Keyboard } from 'lucide-react';

// Subcomponents
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CaseStudies from './components/CaseStudies';
import Experience from './components/Experience';
import Education from './components/Education';
import InteractiveSandbox from './components/InteractiveSandbox';
import Results from './components/Results';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStatus, setLoadingStatus] = useState('BOOTSTRAPPING CREATIVE PIPELINE...');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Global Interactive Theme configuration state
  const [primaryColor, setPrimaryColor] = useState('#22d3ee'); // Default Neon Cyan
  const [noiseEnabled, setNoiseEnabled] = useState(true);
  const [vibeMode, setVibeMode] = useState<'future' | 'brutal' | 'glass' | 'aurora'>('future');
  const [showShortcutsHUD, setShowShortcutsHUD] = useState(true);

  useEffect(() => {
    const statusPhrases = [
      { max: 20, text: 'BOOTSTRAPPING CREATIVE PIPELINE...' },
      { max: 45, text: 'LOADING SITE ASSETS (VECTOR FONTS, SCHEMICS)...' },
      { max: 70, text: 'COMPILING GRAPHICAL SHADERS & STYLES...' },
      { max: 90, text: 'RESOLVING INTERACTIVE PRESENTATIONS...' },
      { max: 100, text: 'SYSTEM READINESS OPTIMAL. MOUNTING...' }
    ];

    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
          }, 300);
          return 100;
        }

        const increment = Math.floor(Math.random() * 8) + 4;
        const nextProgress = Math.min(prev + increment, 100);

        const currentStatus = statusPhrases.find(p => nextProgress <= p.max);
        if (currentStatus) {
          setLoadingStatus(currentStatus.text);
        }

        return nextProgress;
      });
    }, 70);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore key events if user is typing in form inputs, textareas, or contenteditables
      const active = document.activeElement;
      if (active && (
        active.tagName === 'INPUT' || 
        active.tagName === 'TEXTAREA' || 
        active.getAttribute('contenteditable') === 'true'
      )) {
        return;
      }

      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setIsMenuOpen(prev => !prev);
      }

      const VIBE_MODES: Array<'future' | 'brutal' | 'glass' | 'aurora'> = ['future', 'brutal', 'glass', 'aurora'];

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        setVibeMode(prev => {
          const idx = VIBE_MODES.indexOf(prev);
          const nextIdx = (idx + 1) % VIBE_MODES.length;
          return VIBE_MODES[nextIdx];
        });
      }

      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setVibeMode(prev => {
          const idx = VIBE_MODES.indexOf(prev);
          const prevIdx = (idx - 1 + VIBE_MODES.length) % VIBE_MODES.length;
          return VIBE_MODES[prevIdx];
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Class modifier mapping reflecting active artistic selections
  const getVibeWrapperClass = () => {
    switch (vibeMode) {
      case 'brutal':
        return 'font-mono selection:bg-yellow-400 selection:text-black [&_*]:rounded-none [&_button]:border-2 [&_button]:border-white [&_button]:shadow-[3px_3px_0px_rgba(255,255,255,1)] [&_input]:border-2 [&_textarea]:border-2';
      case 'glass':
        return 'font-sans selection:bg-cyan-500/30 selection:text-white [&_div.bg-neutral-900\\/35]:backdrop-blur-xl [&_div.bg-neutral-900\\/35]:bg-white/5 [&_div.bg-neutral-900\\/35]:border-white/10';
      case 'aurora':
        return 'font-sans selection:bg-fuchsia-500/40 selection:text-white';
      default:
        return 'font-sans selection:bg-cyan-500 selection:text-white';
    }
  };

  return (
    <div className={`min-h-screen bg-black text-neutral-100 transition-all duration-700 relative overflow-x-hidden ${getVibeWrapperClass()}`}>
      
      {/* Background Aurora overlay grids */}
      {vibeMode === 'aurora' && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute top-10 right-[15%] w-[45vw] h-[45vw] rounded-full bg-indigo-600/10 blur-[130px] animate-pulse" />
          <div className="absolute bottom-[20%] left-[5%] w-[40vw] h-[40vw] rounded-full bg-teal-500/5 blur-[120px] animate-pulse" style={{ animationDuration: '6s' }} />
        </div>
      )}

      {/* Global Interactive Noise Grain Layer */}
      {noiseEnabled && <div className="noise-overlay" aria-hidden="true" />}

      {/* Custom Spring Inertia Follower Cursor */}
      <CustomCursor primaryColor={primaryColor} />

      {/* Loading Canvas Splash */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: 'circOut' } }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-6"
          >
            <div className="relative w-16 h-16">
              {/* Outer spinning ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                className="absolute inset-0 border-t-2 border-l-2 rounded-full"
                style={{ borderColor: primaryColor }}
              />
              {/* Inner percentage numerical counter */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[10px] font-mono font-bold tracking-tighter" style={{ color: primaryColor }}>
                  {loadingProgress}%
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 max-w-xs text-center px-4">
              <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400" style={{ color: primaryColor }}>
                {loadingStatus}
              </span>
              {/* Progress bar container */}
              <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <motion.div 
                  className="h-full rounded-full"
                  animate={{ width: `${loadingProgress}%` }}
                  transition={{ ease: 'easeOut', duration: 0.1 }}
                  style={{ backgroundColor: primaryColor }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <>
          {/* Main Glass Header bar navigation */}
          <nav className="fixed top-0 left-0 right-0 z-40 px-6 py-5 flex justify-between items-center bg-black/60 backdrop-blur-md border-b border-white/5">
            {/* Visual wordmark logo branding */}
            <a 
              href="#" 
              className="text-xl md:text-2xl font-bold font-display tracking-widest text-white hover:opacity-80 transition-opacity"
            >
              SENITHA
              <span className="inline-block w-1.5 h-1.5 rounded-full ml-1" style={{ backgroundColor: primaryColor }} />
            </a>

            {/* Desktop link navigation */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-mono uppercase tracking-widest">
              <a href="#about" className="text-gray-400 hover:text-white transition-colors">ABOUT</a>
              <a href="#services" className="text-gray-400 hover:text-white transition-colors">SERVICES</a>
              <a href="#process" className="text-gray-400 hover:text-white transition-colors">PROCESS</a>
              <a href="#skills" className="text-gray-400 hover:text-white transition-colors">SKILLS</a>
              <a href="#work" className="text-gray-400 hover:text-white transition-colors">WORK & PORTFOLIO</a>
              <a href="#case-studies" className="text-gray-400 hover:text-white transition-colors">CASE STUDIES</a>
              <a href="#experience" className="text-gray-400 hover:text-white transition-colors">JOURNEY</a>
              <a href="#education" className="text-gray-400 hover:text-white transition-colors">EDUCATION</a>
              <a href="#sandbox" className="text-gray-400 hover:text-white transition-colors">PLAYGROUND</a>
              <a href="#faq" className="text-gray-400 hover:text-white transition-colors">FAQ</a>
              <a href="#contact" className="text-gray-400 hover:text-white transition-colors">CONTACT</a>
            </div>

            {/* Nav Accessory tools */}
            <div className="flex items-center gap-4">
              {/* Layout filter capsule badge */}
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[10px] font-mono uppercase text-gray-400">
                <Laptop size={12} style={{ color: primaryColor }} />
                <span>Preset: {vibeMode}</span>
              </div>

              {/* Mobile hamburger menu toggle */}
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 hover:bg-white/5 rounded-xl border border-white/5 transition-colors cursor-pointer text-white"
                aria-label="Toggle navigation drawer"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>

          {/* Mobile slide-down menu dashboard overlay */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-x-0 top-[73px] bg-black border-b border-white/10 z-30 px-6 py-8 flex flex-col gap-6 lg:hidden"
              >
                <div className="flex flex-col gap-4 font-mono text-sm tracking-widest uppercase">
                  <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors">ABOUT</a>
                  <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors">SERVICES</a>
                  <a href="#process" onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors">PROCESS</a>
                  <a href="#skills" onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors">SKILLS</a>
                  <a href="#work" onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors">WORK & PORTFOLIO</a>
                  <a href="#case-studies" onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors">CASE STUDIES</a>
                  <a href="#experience" onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors">JOURNEY</a>
                  <a href="#education" onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors">EDUCATION</a>
                  <a href="#sandbox" onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors">PLAYGROUND</a>
                  <a href="#faq" onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors">FAQ</a>
                  <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white transition-colors">CONTACT</a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Unified layout view layers */}
          <main className="relative z-10">
            <Hero primaryColor={primaryColor} />
            
            <About primaryColor={primaryColor} />
            
            <Services primaryColor={primaryColor} />
            
            <Process primaryColor={primaryColor} />
            
            <Skills primaryColor={primaryColor} />
            
            <Projects primaryColor={primaryColor} />
            
            <CaseStudies primaryColor={primaryColor} />
            
            <Results primaryColor={primaryColor} />
            
            <Experience primaryColor={primaryColor} />
            
            <Education primaryColor={primaryColor} />
            
            {/* The Creative Playground Bento Segment */}
            <InteractiveSandbox 
              primaryColor={primaryColor}
              setPrimaryColor={setPrimaryColor}
              noiseEnabled={noiseEnabled}
              setNoiseEnabled={setNoiseEnabled}
              vibeMode={vibeMode}
              setVibeMode={setVibeMode}
            />

            <Testimonials />
            
            <FAQ primaryColor={primaryColor} />
            
            <FinalCTA primaryColor={primaryColor} />
            
            <Contact primaryColor={primaryColor} />
          </main>

          {/* Keyboard Shortcuts Floating Guide HUD */}
          <AnimatePresence>
            {showShortcutsHUD && (
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                className="fixed bottom-6 left-6 z-[45] bg-neutral-900/95 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-2xl max-w-sm hidden sm:block pointer-events-auto"
                style={{ borderLeftWidth: '4px', borderLeftColor: primaryColor }}
              >
                <div className="flex items-center justify-between gap-6 mb-3">
                  <div className="flex items-center gap-2 text-white">
                    <Keyboard size={16} className="transition-colors duration-500" style={{ color: primaryColor }} />
                    <span className="text-xs font-mono font-bold tracking-wider uppercase text-white">Shortcuts System</span>
                  </div>
                  <button 
                    onClick={() => setShowShortcutsHUD(false)}
                    className="p-1 text-gray-500 hover:text-white rounded-lg hover:bg-white/5 transition cursor-pointer"
                    title="Hide Guide"
                  >
                    <X size={14} />
                  </button>
                </div>
                
                <div className="space-y-2.5 font-mono text-[10px] text-gray-400">
                  <div className="flex items-center justify-between gap-4">
                    <span>Toggle Navigation Menu</span>
                    <span className="flex gap-1 items-center">
                      <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/15 text-white font-bold">M</kbd>
                      {isMenuOpen && <span className="w-1.5 h-1.5 rounded-full bg-green-500" title="Active" />}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span>Cycle Vibe Presets</span>
                    <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/15 text-white font-bold">← / →</kbd>
                  </div>
                </div>
              </motion.div>
            )}

            {!showShortcutsHUD && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setShowShortcutsHUD(true)}
                className="fixed bottom-6 left-6 z-[45] p-3 rounded-full bg-neutral-900/95 border border-white/10 text-gray-400 hover:text-white shadow-xl transition cursor-pointer hover:scale-105"
                title="Show Keyboard Shortcuts Info"
              >
                <Keyboard size={18} />
              </motion.button>
            )}
          </AnimatePresence>

          <Footer />
        </>
      )}
    </div>
  );
}
