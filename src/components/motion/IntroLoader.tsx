import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../../data/profile';

const SESSION_KEY = 'sp-intro-seen';

export function IntroLoader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') return;
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      return;
    }

    setVisible(true);
    const start = performance.now();
    const duration = 760;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Fast ease-out curve for crisp mechanical feel
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#080809] px-6 py-8 sm:px-12"
        >
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-[#5e5d58]">
            <span>{PROFILE.fullName.toUpperCase()}</span>
            <span>{PROFILE.location.toUpperCase()}</span>
          </div>

          <div className="flex flex-col items-start">
            <div className="flex items-baseline gap-4">
              <span className="text-[clamp(3.6rem,11vw,8.5rem)] font-semibold leading-none tracking-[-0.05em] text-[#ebe9e1]">
                {String(progress).padStart(2, '0')}
              </span>
              <span className="editorial-italic text-[clamp(2rem,5vw,4rem)] text-[#ff4d1c]">
                %
              </span>
            </div>

            <div className="mt-6 h-px w-full max-w-[360px] overflow-hidden bg-[#ebe9e1]/12">
              <motion.div
                style={{ width: `${progress}%` }}
                className="h-full bg-[#ff4d1c]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#5e5d58]">
            <span>PORTFOLIO / 2026</span>
            <span>LOADING</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
