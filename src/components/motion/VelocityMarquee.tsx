import { useRef } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useTransform,
  useSpring,
  useMotionValue,
  useAnimationFrame,
} from 'framer-motion';

function wrap(min: number, max: number, v: number) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

interface VelocityMarqueeProps {
  items: string[];
  baseVelocity?: number;
}

export function VelocityMarquee({ items, baseVelocity = -2.4 }: VelocityMarqueeProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1400], [0, 4.5], {
    clamp: false,
  });

  const directionFactor = useRef<number>(1);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();

    if (vf < -0.05) {
      directionFactor.current = -1;
    } else if (vf > 0.05) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 4);
    baseX.set(baseX.get() + moveBy);
  });

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-hairline bg-[#0e0e10] py-5 select-none">
      <motion.div
        style={{ x }}
        className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-mono text-xs tracking-[0.22em] text-[#9a988f] transition-colors hover:text-[#ebe9e1]">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d1c]/80" aria-hidden="true" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
