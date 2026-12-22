import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 42, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 42, mass: 0.2 });

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    if (!mq.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let lastX = -100;
    let lastY = -100;

    const evaluateTarget = (target: HTMLElement | null) => {
      if (!target) {
        setLabel(null);
        setHovered(false);
        return;
      }

      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        const text = cursorEl.getAttribute('data-cursor');
        setLabel(text && text !== 'true' ? text : null);
        setHovered(true);
        return;
      }

      const interactive = target.closest('a, button, input, textarea, select, [role="button"]');
      if (interactive) {
        setLabel(null);
        setHovered(true);
        return;
      }

      setLabel(null);
      setHovered(false);
    };

    const handleMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      evaluateTarget(e.target as HTMLElement | null);
    };

    const recheckPointer = () => {
      // Clear sticky hover/label after modals open, routes change, or buttons unmount
      window.requestAnimationFrame(() => {
        const el = document.elementFromPoint(lastX, lastY) as HTMLElement | null;
        evaluateTarget(el);
      });
    };

    const handleClick = () => {
      setLabel(null);
      setHovered(false);
      window.setTimeout(recheckPointer, 60);
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => {
      setPressed(false);
      window.setTimeout(recheckPointer, 40);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLabel(null);
        setHovered(false);
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('click', handleClick);
    window.addEventListener('scroll', recheckPointer, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', recheckPointer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const ringSize = label ? 76 : hovered ? 44 : 28;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      {/* Outer spring ring / label pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: pressed ? 0.86 : 1,
          opacity: visible ? 1 : 0,
          backgroundColor: label
            ? 'rgba(255, 77, 28, 0.96)'
            : hovered
              ? 'rgba(235, 233, 225, 0.06)'
              : 'rgba(235, 233, 225, 0)',
          borderColor: label
            ? 'rgba(255, 77, 28, 1)'
            : hovered
              ? 'rgba(235, 233, 225, 0.5)'
              : 'rgba(235, 233, 225, 0.28)',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        <AnimatePresence mode="wait">
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.14 }}
              className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#0b0b0c]"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Precision inner dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !label ? 1 : 0,
          scale: pressed ? 1.8 : hovered ? 0.5 : 1,
          backgroundColor: hovered ? '#ff4d1c' : '#ebe9e1',
        }}
        transition={{ duration: 0.15 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full"
      />
    </div>
  );
}
