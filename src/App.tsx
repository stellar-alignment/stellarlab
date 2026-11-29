import React, { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SoftAurora } from './components/layout/SoftAurora';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Researcher } from './pages/Researcher';
import { Research } from './pages/Research';
import { Projects } from './pages/Projects';
import { Publications } from './pages/Publications';
import { Models } from './pages/Models';
import { LatestNews } from './pages/LatestNews';
import { Contact } from './pages/Contact';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ScrollManager: React.FC<{ lenisRef: React.MutableRefObject<Lenis | null> }> = ({ lenisRef }) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(element, { offset: -80 });
        } else {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    ScrollTrigger.refresh();
  }, [pathname, hash, lenisRef]);

  return null;
};

export const App: React.FC = () => {
  const lenisRef = useRef<Lenis | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({
        autoRaf: false,
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-background text-ink-primary flex flex-col font-sans selection:bg-accent-blue/15 selection:text-ink-primary relative"
    >
      <SoftAurora />
      <ScrollManager lenisRef={lenisRef} />
      <Navbar />
      <main className="flex-grow relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/researcher" element={<Researcher />} />
          <Route path="/founder" element={<Researcher />} />
          <Route path="/research" element={<Research />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/models" element={<Models />} />
          <Route path="/news" element={<LatestNews />} />
          <Route path="/updates" element={<LatestNews />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
