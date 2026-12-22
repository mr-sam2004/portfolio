import { ReactNode, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltStageProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  sheen?: boolean;
}

/**
 * Spring-damped 3D perspective stage with subtle moving studio specular sheen.
 * Creates a tactile, cinematic camera-dolly feel directly on GPU transform layers.
 */
export function TiltStage({
  children,
  className = '',
  maxTilt = 6,
  sheen = true,
}: TiltStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const [active, setActive] = useState(false);

  const springX = useSpring(rawX, { stiffness: 190, damping: 22, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 190, damping: 22, mass: 0.45 });

  const rotateY = useTransform(springX, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(springY, [0, 1], [maxTilt, -maxTilt]);
  const sheenX = useTransform(springX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(springY, [0, 1], ['0%', '100%']);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    rawX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    rawY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
    if (!active) setActive(true);
  };

  const handleLeave = () => {
    rawX.set(0.5);
    rawY.set(0.5);
    setActive(false);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ perspective: 1100 }}
      className={className}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full w-full will-change-transform"
      >
        {children}

        {sheen && (
          <motion.div
            aria-hidden="true"
            style={{
              opacity: active ? 1 : 0,
              background: useTransform(
                [sheenX, sheenY],
                ([x, y]) =>
                  `radial-gradient(380px circle at ${x} ${y}, rgba(235, 233, 225, 0.085), rgba(255, 77, 28, 0.04) 36%, transparent 70%)`,
              ),
            }}
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
          />
        )}
      </motion.div>
    </div>
  );
}
