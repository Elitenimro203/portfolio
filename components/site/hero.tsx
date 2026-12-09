'use client';
import Image from 'next/image';
import { ArrowDownRight, Mail } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReduce } from './use-media';
import { useRef } from 'react';
import { dict, type Locale } from '@/lib/i18n';

const ease = [0.22, 1, 0.36, 1] as const;

// Compétences et projets réels (voir data/journey.ts). Pas de score de confiance inventé.
const tags = [
  { label: 'Python', dx: 6, dy: 8 },
  { label: 'GreenGrow', dx: 8, dy: 5, hot: true },
  { label: 'FastAPI', dx: 5, dy: 9 },
  { label: 'PostgreSQL', dx: 7, dy: 6 },
  { label: 'Vigie des Eaux', dx: 6, dy: 7, hot: true },
];

/** Une ligne de titre qui monte depuis un masque : le texte « s'écrit » ligne par ligne. */
function Line({ children, i, reduce }: { children: React.ReactNode; i: number; reduce: boolean | null }) {
  return (
    <span className="line-mask">
      <motion.span className="line" initial={reduce ? false : { y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 0.9, delay: 0.25 + i * 0.09, ease }}>
        {children}
      </motion.span>
    </span>
  );
}

export function Hero({ locale }: { locale: Locale }) {
  const t = dict[locale].hero;
  const reduce = useReduce();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '8%']);
  const fade = (delay: number) => ({ initial: reduce ? false : { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease } });
  // Cadre de détection : quatre coins qui se resserrent sur le visage, comme un modèle de vision qui « verrouille » sa cible.
  // Le mot géant glisse lentement vers la gauche quand on défile : de la profondeur, sans rien cacher.
  const ghostX = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-18%']);
  const corner = (pos: string, i: number) => (
    <motion.i key={pos} className={`c ${pos}`} initial={reduce ? false : { opacity: 0, scale: 1.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 1.5 + i * 0.05, ease }} />
  );

  return (
    <section className="hero" ref={ref} id="contenu">
      <motion.span className="ghost-word" aria-hidden="true" style={{ x: ghostX }}
        initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.4 }}>DATA</motion.span>
      <div className="shell hero-grid">
        <div className="hero-copy">
          <motion.p className="kicker mono" {...fade(0.05)}><span className="dot" /> {t.file} — LOYI Peniel</motion.p>
          <h1 className="hero-title">
            <Line i={0} reduce={reduce}>{t.titleA}</Line>
            <Line i={1} reduce={reduce}>{t.titleB}</Line>
            <Line i={2} reduce={reduce}>{t.titleC}</Line>
            <Line i={3} reduce={reduce}><em>{t.titleEm}</em></Line>
          </h1>
          <motion.p className="hero-lead" {...fade(0.75)}>{t.lead}</motion.p>
          <motion.div className="hero-actions" {...fade(0.85)}>
            <a className="btn btn-signal" href="#experiences">{t.ctaWork} <ArrowDownRight size={16} /></a>
            <a className="btn btn-ghost" href="#contact"><Mail size={16} /> {t.ctaContact}</a>
          </motion.div>
          <motion.dl className="spec mono" {...fade(0.95)}>
            <div><dt>{t.status}</dt><dd>{t.statusV}</dd></div>
            <div><dt>{t.seeking}</dt><dd><span className="live" aria-hidden="true" />{t.seekingV}</dd></div>
            <div><dt>{t.base}</dt><dd>{t.baseV}</dd></div>
          </motion.dl>
        </div>

        <motion.figure className="specimen" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <div className="specimen-bar mono" aria-hidden="true"><span>IMG_0001.png</span><span>478 × 549</span></div>
          <motion.div className="specimen-body" style={{ y: portraitY }}>
            <Image src="/images/peniel-portrait.png" alt={t.portraitAlt} width={478} height={549} priority sizes="(max-width: 900px) 80vw, 40vw" />
            {!reduce && <motion.span className="scan" aria-hidden="true" initial={{ top: '0%', opacity: 0 }} animate={{ top: ['0%', '100%'], opacity: [0, 1, 1, 0] }} transition={{ duration: 1.4, delay: 0.6, ease: 'easeInOut' }} />}
            <div className="detect" aria-hidden="true">
              {['tl', 'tr', 'br', 'bl'].map(corner)}
              <motion.span className="detect-label mono" initial={reduce ? false : { opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.95, duration: 0.4 }}>
                {t.detect}
              </motion.span>
            </div>
          </motion.div>
          {/* Étiquettes en orbite : comme un modèle de vision qui reconnaît plusieurs objets, puis les suit. */}
          <ul className="orbit" aria-hidden="true">
            {tags.map((tag, i) => (
              <motion.li key={tag.label} className={`tag tag-${i}${tag.hot ? ' is-hot' : ''}`}
                initial={reduce ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.15 + i * 0.12, type: 'spring', stiffness: 320, damping: 20 }}>
                <motion.span className="tag-inner mono"
                  animate={reduce ? undefined : { x: [0, tag.dx, 0, -tag.dx, 0], y: [0, -tag.dy, 0, tag.dy, 0] }}
                  transition={{ duration: 9 + i * 1.3, repeat: Infinity, ease: 'easeInOut', delay: 2.6 + i * 0.12 }}>
                  <i />{tag.label}
                </motion.span>
              </motion.li>
            ))}
          </ul>
          <figcaption className="specimen-foot mono" aria-hidden="true"><span>5.36° N · 4.01° W</span><span>Abidjan</span></figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
