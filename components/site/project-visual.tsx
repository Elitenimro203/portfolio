'use client';
import { motion, useInView } from 'motion/react';
import { useReduce } from './use-media';
import { useRef } from 'react';
import type { Project } from '@/data/projects';

/**
 * Petites illustrations animées, une par projet. Elles racontent ce que fait le projet
 * (une feuille diagnostiquée, une rivière surveillée…) et ne prétendent pas être des captures.
 */
export function ProjectVisual({ kind, play = true }: { kind: Project['visual']; play?: boolean }) {
  const reduce = useReduce();
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const on = (play && inView) || !!reduce;
  const draw = (delay = 0, duration = 1) => ({ initial: reduce ? false : { pathLength: 0 }, animate: { pathLength: on ? 1 : 0 }, transition: { duration, delay, ease: [0.65, 0, 0.35, 1] as const } });
  const pop = (delay = 0) => ({ initial: reduce ? false : { scale: 0, opacity: 0 }, animate: on ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }, transition: { delay, type: 'spring' as const, stiffness: 300, damping: 18 } });

  return (
    <svg ref={ref} className="pv" viewBox="0 0 200 140" fill="none" aria-hidden="true">
      <defs>
        <pattern id={`g-${kind}`} width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" stroke="currentColor" strokeOpacity=".08" /></pattern>
      </defs>
      <rect width="200" height="140" fill={`url(#g-${kind})`} />
      {kind === 'leaf' && <g>
        <motion.path d="M60 112C52 70 80 32 140 26c4 52-26 86-80 86Z" stroke="currentColor" strokeWidth="2" {...draw(0, 1.1)} />
        <motion.path d="M60 112 128 38M84 86l-8-26M100 68l-6-22M84 86l26 4M100 68l24 2" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.4" {...draw(0.5, 0.9)} />
        <motion.circle cx="112" cy="58" r="5" fill="var(--signal)" {...pop(1.1)} />
        <motion.circle cx="121" cy="66" r="3" fill="var(--signal)" {...pop(1.2)} />
        <motion.rect x="100" y="46" width="32" height="30" stroke="var(--signal)" strokeWidth="1.6" {...draw(1.3, 0.6)} />
        <motion.text x="100" y="88" fontSize="8" fill="var(--signal)" fontFamily="var(--font-geist-mono)" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: on ? 1 : 0 }} transition={{ delay: 1.8 }}>diag()</motion.text>
      </g>}
      {kind === 'river' && <g>
        <motion.path d="M-4 96C30 70 52 108 84 84s44-50 72-34 34 6 52-4" stroke="var(--data)" strokeWidth="5" strokeLinecap="round" {...draw(0, 1.4)} />
        <motion.path d="M-4 96C30 70 52 108 84 84s44-50 72-34 34 6 52-4" stroke="var(--data)" strokeOpacity=".25" strokeWidth="14" strokeLinecap="round" {...draw(0.1, 1.4)} />
        {[[40, 86, 0.9], [96, 74, 1.1]].map(([x, y, d]) => <motion.circle key={x} cx={x} cy={y} r="5" fill="var(--bg)" stroke="currentColor" strokeWidth="2" {...pop(d)} />)}
        <motion.circle cx="150" cy="50" r="5" fill="var(--signal)" {...pop(1.3)} />
        {!reduce && on && <motion.circle cx="150" cy="50" r="5" stroke="var(--signal)" strokeWidth="1.5" initial={{ scale: 1, opacity: 0.8 }} animate={{ scale: 3.2, opacity: 0 }} transition={{ delay: 1.5, duration: 1.4, repeat: 2 }} style={{ transformOrigin: '150px 50px' }} />}
        <motion.path d="M130 22h22l-2 18" stroke="currentColor" strokeOpacity=".4" {...draw(1.6, 0.4)} />
      </g>}
      {kind === 'tree' && <g>
        <motion.path d="M100 124V58" stroke="currentColor" strokeWidth="3" strokeLinecap="round" {...draw(0, 0.7)} />
        <motion.path d="M100 92 76 74M100 80l26-18M100 66 84 46M100 62l14-22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...draw(0.6, 0.7)} />
        {[[76, 74, 1.2], [126, 62, 1.3], [84, 46, 1.4], [114, 40, 1.5], [100, 54, 1.6]].map(([x, y, d], i) => <motion.circle key={i} cx={x} cy={y} r={i === 4 ? 9 : 7} fill={i === 4 ? 'var(--signal)' : 'currentColor'} fillOpacity={i === 4 ? 1 : 0.18} {...pop(d)} />)}
        <path d="M60 124h80" stroke="currentColor" strokeOpacity=".3" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <motion.rect key={i} x={30 + i * 21} y="130" width="14" height="3" fill={i < 5 ? 'var(--signal)' : 'currentColor'} fillOpacity={i < 5 ? 1 : 0.2} {...pop(0.2 + i * 0.08)} />)}
      </g>}
      {kind === 'ticket' && <g>
        <path d="M14 104h172" stroke="currentColor" strokeOpacity=".25" strokeDasharray="3 4" />
        {[0, 1, 2].map((i) => (
          <motion.g key={i} initial={reduce ? false : { x: -40, opacity: 0 }} animate={on ? { x: 0, opacity: 1 } : { x: -40, opacity: 0 }} transition={{ delay: 0.2 + i * 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <rect x={24 + i * 56} y="40" width="44" height="56" rx="3" fill="var(--surface)" stroke="currentColor" strokeWidth="1.6" />
            <path d={`M${32 + i * 56} 54h28M${32 + i * 56} 62h20M${32 + i * 56} 70h24`} stroke="currentColor" strokeOpacity=".35" strokeWidth="2" />
            <motion.path d={`M${36 + i * 56} 82l6 6 12-12`} stroke={i === 2 ? 'var(--signal)' : 'var(--data)'} strokeWidth="2.4" strokeLinecap="round" {...draw(1 + i * 0.25, 0.4)} />
          </motion.g>
        ))}
      </g>}
      {kind === 'grid' && <g>
        {Array.from({ length: 32 }, (_, i) => {
          const x = 30 + (i % 8) * 20, y = 34 + Math.floor(i / 8) * 20;
          const absent = [5, 11, 22, 28].includes(i);
          return <motion.rect key={i} x={x} y={y} width="12" height="12" rx="2" fill={absent ? 'var(--signal)' : 'currentColor'} fillOpacity={absent ? 1 : 0.22} {...pop(0.1 + i * 0.03)} />;
        })}
      </g>}
    </svg>
  );
}
