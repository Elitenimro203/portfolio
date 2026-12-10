'use client';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { dict, type Locale } from '@/lib/i18n';
import { useReduce } from './use-media';

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Accueil éditorial : le portrait monte depuis le bas de son panneau, la phrase apparaît mot à mot
 * (sans masque), puis la signature « Peniel » s'écrit de gauche à droite, comme la note manuscrite
 * du site d'origine.
 */
export function Hero({ locale }: { locale: Locale }) {
  const t = dict[locale].hero;
  const reduce = useReduce();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '6%']);

  const words = t.title.split(' ');
  const word = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: '0.25em', filter: 'blur(6px)' },
    animate: { opacity: 1, y: '0em', filter: 'blur(0px)' },
    transition: { duration: 0.9, delay: 0.5 + i * 0.07, ease },
  });
  const fade = (delay: number) => ({ initial: reduce ? false : { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1, delay } });
  const after = 0.5 + words.length * 0.07;

  return (
    <section className="hero-ed" ref={ref} id="contenu">
      <div className="hero-ed-panel">
        <motion.div className="hero-ed-portrait" style={{ y: portraitY }}
          initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.4, delay: 0.2, ease }}>
          <Image src="/images/peniel-portrait-pied.png" alt={t.portraitAlt} width={512} height={1004} priority sizes="(max-width: 899px) 80vw, 40vw" />
        </motion.div>
        <span className="hero-ed-side">{t.side}</span>
      </div>

      <div className="hero-ed-copy">
        <h1 className="hero-ed-title">
          {words.map((w, i) => <motion.span key={i} className="w" {...word(i)}>{w}{' '}</motion.span>)}
          <motion.em className="w" {...word(words.length)}>{t.titleSense}</motion.em>
          <motion.span className="w stop" {...word(words.length + 1)}>.</motion.span>
        </h1>
        <motion.div className="hero-ed-cols" {...fade(after + 0.3)}>
          <p>{t.colA}</p>
          <p>{t.colB}</p>
        </motion.div>
        <div className="hero-ed-sign">
          <motion.span className="sig" aria-label="Peniel"
            initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 1.8, delay: after + 0.8, ease: [0.5, 0.1, 0.3, 1] }}>Peniel</motion.span>
          <motion.small {...fade(after + 2.2)}>{t.motto}</motion.small>
        </div>
        <motion.div className="hero-ed-links" {...fade(after + 1.1)}>
          <a href="#experiences">{t.ctaWork}</a>
          <a href="#contact">{t.ctaContact}</a>
        </motion.div>
      </div>
    </section>
  );
}
