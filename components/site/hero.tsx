'use client';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { site } from '@/data/site';
import { ARBRE, dessinerArbre } from '@/lib/arbre';
import { dict, type Locale } from '@/lib/i18n';
import { useReduce } from './use-media';

/** Graine du jour : un arbre différent chaque jour, le même pour tout le monde ce jour-là. */
function seedOfDay(d = new Date()) {
  return d.getUTCFullYear() * 1000 + Math.floor((d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5);
}

/** L'acacia de Yiri, dessiné par son propre code. Il ne pousse pas : il respire. */
function Acacia({ seed }: { seed: number }) {
  const { branches, feuilles } = useMemo(() => dessinerArbre(seed), [seed]);
  const { L, H } = ARBRE;
  return (
    <svg className="acacia" viewBox={`0 74 ${L} ${H - 74 - 14}`} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {branches.map((b, i) => <path key={i} d={b.d} strokeWidth={b.e} className="acacia-bois" />)}
      <g className="acacia-feuillage">
        {feuilles.map((f, i) => (
          <g key={i} transform={`translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${f.a.toFixed(0)})`}>
            <ellipse rx={f.r.toFixed(1)} ry={(f.r * 0.58).toFixed(1)} className={`sv-${f.ton}`} />
            {f.reflet && <ellipse cx={(-f.r * 0.28).toFixed(1)} cy={(-f.r * 0.16).toFixed(1)} rx={(f.r * 0.42).toFixed(1)} ry={(f.r * 0.17).toFixed(1)} className="sv-reflet" />}
          </g>
        ))}
      </g>
    </svg>
  );
}

export function Hero({ locale }: { locale: Locale }) {
  const t = dict[locale].hero;
  const reduce = useReduce();
  const ref = useRef<HTMLElement>(null);
  const [seed, setSeed] = useState<number | null>(null);
  useEffect(() => setSeed(seedOfDay()), []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Le soleil se couche doucement quand on quitte le hero.
  const sunY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '60%']);
  const today = new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long' }).format(new Date());
  const isToday = seed === seedOfDay();

  return (
    <section className="hero-s" ref={ref} id="contenu">
      <div className="shell hero-s-grid">
        <div className="hero-s-copy">
          <p className="hero-s-who">LOYI Peniel <span>·</span> Abidjan</p>
          <h1 className="hero-s-title">{t.titleA} {t.titleB} {t.titleC} <em>{t.titleEm}</em></h1>
          <p className="hero-s-lead">{t.lead}</p>
          <p className="hero-s-links">
            <a href="#experiences">{t.ctaWork}</a>
            {site.cv.fr && <a href={(locale === 'en' && site.cv.en) || site.cv.fr} download>{dict[locale].journal.cv}</a>}
            <a href="#contact">{t.ctaContact}</a>
          </p>
        </div>

        <figure className="scene">
          <div className="scene-sky">
            <motion.span className="sun" style={{ y: sunY }}
              initial={reduce ? false : { y: '120%' }} animate={{ y: '0%' }} transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }} />
            <button type="button" className="scene-tree" onClick={() => setSeed((s) => (s ?? seedOfDay()) + 1 + Math.floor(Math.random() * 500))}
              aria-label={locale === 'fr' ? 'Dessiner un autre arbre' : 'Draw another tree'}>
              {seed !== null && (
                <motion.span key={seed} className="scene-tree-inner" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: isToday ? 0.6 : 0 }}>
                  <Acacia seed={seed} />
                </motion.span>
              )}
            </button>
            <Image className="scene-portrait" src="/images/peniel-portrait.png" alt={t.portraitAlt} width={478} height={549} priority sizes="(max-width: 900px) 70vw, 30vw" />
          </div>
          <figcaption className="scene-cap">
            <span className="scene-phrase">« {locale === 'fr' ? 'Comprendre avant de construire.' : 'Understand before you build.'} »</span>
            <span className="scene-note">
              {isToday
                ? (locale === 'fr' ? `L’arbre du ${today}, dessiné par le code de Yiri, mon application. Touchez-le pour une autre Saison.` : `Today’s tree (${today}), drawn by the code of Yiri, my app. Tap it for another Season.`)
                : (locale === 'fr' ? 'Une autre Saison, un autre arbre. Même code, jamais le même dessin.' : 'Another Season, another tree. Same code, never the same drawing.')}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
