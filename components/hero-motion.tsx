'use client';
import { motion, useReducedMotion } from 'motion/react';

const ease = [0.22, 1, 0.36, 1] as const;

/** Le titre monte ligne par ligne depuis un masque, comme s'il s'écrivait. */
export function TitleLines({ lines, em }: { lines: string[]; em: string }) {
  const reduce = useReducedMotion();
  const all = [...lines, em];
  return (
    <>
      {all.map((line, i) => (
        <span className="line-mask" key={line}>
          <motion.span className="line" initial={reduce ? false : { y: '108%' }} animate={{ y: '0%' }} transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease }}>
            {i === all.length - 1 ? <em>{line}</em> : line}
          </motion.span>
          {i < all.length - 1 && ' '}
        </span>
      ))}
    </>
  );
}

/** « Code, Build, Impact » s'écrit à la main, mot après mot, puis le trait orange se dessine. */
export function HandNote() {
  const reduce = useReducedMotion();
  const words = ['Code', 'Build', 'Impact'];
  return (
    <p className="hand-note">
      {words.map((w, i) => (
        <motion.span key={w} className="hand-word" initial={reduce ? false : { clipPath: 'inset(-20% 100% -20% 0)' }} animate={{ clipPath: 'inset(-20% 0% -20% 0)' }} transition={{ duration: 0.55, delay: 1.5 + i * 0.45, ease: 'easeInOut' }}>{w}</motion.span>
      ))}
      <motion.span className="hand-line" style={{ originX: 0 }} initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.45, delay: 2.9, ease: 'easeOut' }} />
    </p>
  );
}
