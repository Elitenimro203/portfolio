'use client';
import { motion } from 'motion/react';
import { useReduce } from './use-media';

/**
 * Monogramme « PL » : une seule tige porte la boucle du P et le pied orange du L.
 * Au chargement, le tracé se dessine comme un trait de stylo, puis le pied du L apparaît.
 */
export function Monogram({ size = 34, animate = true }: { size?: number; animate?: boolean }) {
  const reduce = useReduce();
  const draw = animate && !reduce;
  const t = (delay: number, duration = 0.7) => ({ duration, delay, ease: [0.65, 0, 0.35, 1] as const });
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="monogram">
      <motion.path d="M11 36V4" stroke="currentColor" strokeWidth="4.2" strokeLinecap="square"
        initial={draw ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={t(0.1, 0.5)} />
      <motion.path d="M11 4h9.5a7.5 7.5 0 0 1 0 15H11" stroke="currentColor" strokeWidth="4.2" strokeLinecap="square" strokeLinejoin="miter"
        initial={draw ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={t(0.5)} />
      <motion.path d="M11 36h18" stroke="var(--signal)" strokeWidth="4.2" strokeLinecap="square"
        initial={draw ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={t(1.05, 0.4)} />
      <motion.rect x="32" y="33.9" width="4.2" height="4.2" fill="var(--signal)"
        initial={draw ? { scale: 0 } : false} animate={{ scale: 1 }} transition={{ delay: 1.4, type: 'spring', stiffness: 400, damping: 18 }} />
    </svg>
  );
}
