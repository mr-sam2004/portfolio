import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface TextRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function TextReveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: TextRevealProps) {
  const animationProps = immediate
    ? {
        initial: { y: '105%', opacity: 0.001 },
        animate: { y: '0%', opacity: 1 },
      }
    : {
        initial: { y: '105%', opacity: 0.001 },
        whileInView: { y: '0%', opacity: 1 },
        viewport: { once: true, amount: 'some' as const },
      };

  return (
    <span className={`block overflow-hidden pb-[0.18em] -mb-[0.16em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        {...animationProps}
        transition={{
          duration: 0.78,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function FadeUp({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: FadeUpProps) {
  const animationProps = immediate
    ? {
        initial: { y: 20, opacity: 0 },
        animate: { y: 0, opacity: 1 },
      }
    : {
        initial: { y: 20, opacity: 0 },
        whileInView: { y: 0, opacity: 1 },
        viewport: { once: true, amount: 'some' as const },
      };

  return (
    <motion.div
      className={className}
      {...animationProps}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
