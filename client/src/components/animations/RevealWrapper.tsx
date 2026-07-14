import { motion, useInView, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useRef } from 'react';

interface RevealWrapperProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'left';
  className?: string;
}

function RevealWrapper({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}: RevealWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.1, once: true });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={prefersReducedMotion ? { opacity: 0 } : {
        opacity: 0,
        y: direction === 'up' ? 20 : 0,
        x: direction === 'left' ? -20 : 0,
      }}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : undefined}
      transition={prefersReducedMotion
        ? { duration: 0.15, ease: 'easeOut', delay }
        : { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay }
      }
    >
      {children}
    </motion.div>
  );
}

export default RevealWrapper;
