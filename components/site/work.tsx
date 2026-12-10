'use client';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { projects } from '@/data/projects';
import { dict, paths, type Locale } from '@/lib/i18n';
import { ProjectVisual } from './project-visual';
import { TransitionLink as Link } from './transition-link';
import { Reveal, SectionHead } from './reveal';
import { useMedia, useReduce } from './use-media';

const ease = [0.22, 1, 0.36, 1] as const;

/** GreenGrow en tête : la vraie capture du tableau de bord, qui se dévoile puis glisse très légèrement au défilement. */
function Now({ locale }: { locale: Locale }) {
  const t = dict[locale].work;
  const reduce = useReduce();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-4%', '4%']);
  return (
    <figure className="now" ref={ref}>
      <Link href={paths.project(locale, 'greengrow')} className="now-link" aria-label={t.nowLink}>
      <motion.div className="now-frame vt-gg" initial={reduce ? false : { clipPath: 'inset(12% 8% 12% 8% round 6px)', opacity: 0.4 }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 6px)', opacity: 1 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1.2, ease }}>
        <motion.div className="now-img" style={{ y }}>
          <Image className="only-light" src="/images/projets/greengrow/dashboard.webp" alt={t.nowCap} width={1600} height={1000} sizes="(max-width: 899px) 100vw, 64vw" />
          <Image className="only-dark" src="/images/projets/greengrow/dashboard-sombre.webp" alt="" width={1600} height={1000} sizes="(max-width: 899px) 100vw, 64vw" />
        </motion.div>
      </motion.div>
      </Link>
      <figcaption className="now-text">
        <p className="now-label">{t.now}</p>
        <p className="now-title">GreenGrow</p>
        <p className="now-body">{t.nowText}</p>
        <Link className="link-arrow" href={paths.project(locale, 'greengrow')}>{t.nowLink} <ArrowRight size={16} /></Link>
        <p className="now-cap">{t.nowCap}</p>
      </figcaption>
    </figure>
  );
}

export function Work({ locale }: { locale: Locale }) {
  const t = dict[locale].work;
  const fine = useMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)');

  return (
    <section className="work" id="experiences">
      <div className="shell">
        <SectionHead index={t.index} title={t.title} em={t.titleEm} lead={t.lead} />
        <Reveal><Now locale={locale} /></Reveal>
        <ol className="exp-list">
          {projects.map((p, i) => {
            const pt = p[locale];
            return (
              <motion.li key={p.slug} className="exp" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, delay: i * 0.05, ease }}>
                <Link href={paths.project(locale, p.slug)} className={`exp-link${p.slug === 'vigie-des-eaux' ? ' vt-vg' : ''}`}>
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
        </ol>
      </div>
    </section>
  );
}
