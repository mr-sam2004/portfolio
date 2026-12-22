import { lazy, Suspense, useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CustomCursor } from './components/motion/CustomCursor';
import { LenisContext, useLenisScroll } from './context/LenisContext';

const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const Projects = lazy(() => import('./pages/Projects').then((m) => ({ default: m.Projects })));
const Experience = lazy(() => import('./pages/Experience').then((m) => ({ default: m.Experience })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));

function RouteFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <span className="h-5 w-5 animate-spin rounded-full border border-[#ebe9e1]/20 border-t-[#ff4d1c]" />
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  const { scrollToTop } = useLenisScroll();

  useEffect(() => {
    scrollToTop(true);
  }, [location.pathname, scrollToTop]);

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LenisContext.Provider value={lenisRef}>
        <BrowserRouter>
          <div className="film-grain" aria-hidden="true" />
          <CustomCursor />
          <div className="relative min-h-screen bg-[#0b0b0c] text-[#ebe9e1]">
            <Navbar />
            <main>
              <AppRoutes />
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </LenisContext.Provider>
    </MotionConfig>
  );
}
