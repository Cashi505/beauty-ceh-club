import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface MaskRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  amount?: number | 'some' | 'all';
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

function getInitialTransform(direction: NonNullable<MaskRevealProps['direction']>, distance: number) {
  switch (direction) {
    case 'down':
      return { x: 0, y: -distance, clipPath: 'inset(100% 0% 0% 0%)' };
    case 'left':
      return { x: distance, y: 0, clipPath: 'inset(0% 0% 0% 100%)' };
    case 'right':
      return { x: -distance, y: 0, clipPath: 'inset(0% 100% 0% 0%)' };
    case 'up':
    default:
      return { x: 0, y: distance, clipPath: 'inset(0% 0% 100% 0%)' };
  }
}

/**
 * Vasari-вдохновлённое появление контента из клип-маски со сдвигом.
 * Не использует чистый opacity fade и уважает prefers-reduced-motion.
 */
export function MaskReveal({
  children,
  className,
  delay = 0,
  duration = 0.78,
  distance = 28,
  direction = 'up',
  amount = 0.2,
}: MaskRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialState = getInitialTransform(direction, distance);

  return (
    <motion.div
      className={className}
      initial={initialState}
      whileInView={{
        x: 0,
        y: 0,
        clipPath: 'inset(0% 0% 0% 0%)',
      }}
      viewport={{ once: true, amount }}
      transition={{
        duration,
        delay,
        ease: EDITORIAL_EASE,
      }}
      style={{ willChange: 'transform, clip-path' }}
    >
      {children}
    </motion.div>
  );
}
