'use client';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { useState } from 'react';
import { projects } from '@/data/projects';
import { dict, paths, type Locale } from '@/lib/i18n';
import { ProjectVisual } from './project-visual';
import { SectionHead } from './reveal';
import { useMedia, useReduce } from './use-media';

export function Work({ locale }: { locale: Locale }) {
  const t = dict[locale].work;
  const reduce = useReduce();
  const fine = useMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)');
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28 }), sy = useSpring(y, { stiffness: 260, damping: 28 });
  const follow = fine && !reduce;

  return (
    <section className="work" id="experiences">
      <div className="shell">
        <SectionHead index={t.index} title={t.title} em={t.titleEm} lead={t.lead} />
        <ol className="exp-list" onPointerMove={(e) => { if (!follow) return; const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top); }} onPointerLeave={() => setHover(null)}>
          {projects.map((p, i) => {
            const pt = p[locale];
            return (
              <motion.li key={p.slug} className={`exp${hover !== null && hover !== i ? ' is-dim' : ''}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }} onPointerEnter={() => setHover(i)}>
                <Link href={paths.project(locale, p.slug)} className="exp-link">
                  <span className="exp-thumb"><ProjectVisual kind={p.visual} play={!fine} /></span>
                  <span className="exp-n mono">{t.exp}-{p.number}</span>
                  <span className="exp-main"><span className="exp-name">{p.name}</span><span className="exp-desc">{pt.description}</span></span>
                  <span className="exp-cat mono">{pt.category}</span>
                  <span className="exp-stack mono">{p.stack.join(' · ')}</span>
                  <span className="exp-meta mono">{pt.status}{p.year ? ` · ${p.year}` : ''}</span>
                  <span className="exp-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
                  <span className="sr-only">{t.open}</span>
                </Link>
              </motion.li>
            );
          })}
          {follow && (
            <motion.div className="exp-float" style={{ x: sx, y: sy }} aria-hidden="true">
              <AnimatePresence mode="wait">
                {hover !== null && (
                  <motion.div key={hover} className="exp-float-card" initial={{ opacity: 0, scale: 0.85, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.25 }}>
                    <ProjectVisual kind={projects[hover].visual} />
                    <span className="mono">{t.exp}-{projects[hover].number} · {projects[hover].name}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </ol>
      </div>
    </section>
  );
}
