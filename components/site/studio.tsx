'use client';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { studio } from '@/data/studio';
import { dict, type Locale } from '@/lib/i18n';
import { Reveal, SectionHead } from './reveal';
import { useReduce } from './use-media';

/**
 * Galerie sobre : la liste des entreprises à gauche, une seule grande maquette à droite.
 * Survoler, cliquer ou tabuler sur un nom change l'image en fondu. Pas d'épinglage, pas de fausses fenêtres.
 */
export function Studio({ locale }: { locale: Locale }) {
  const t = dict[locale].studio;
  const reduce = useReduce();
  const [active, setActive] = useState(0);
  const s = studio[active];

  return (
    <section className="studio" id="studio">
      <div className="shell">
        <SectionHead index={t.index} title={t.title} em={t.titleEm} lead={t.lead} />
        <div className="gallery">
          <ul className="gallery-list" aria-label={t.pick}>
            {studio.map((it, i) => (
              <li key={it.slug}>
                <button type="button" className={i === active ? 'is-on' : ''} aria-pressed={i === active}
                  onClick={() => setActive(i)} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                  <span className="g-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="g-name">{it.name}</span>
                  <span className="g-sector">{it[locale]}</span>
                </button>
              </li>
            ))}
          </ul>
          <Reveal className="gallery-stage">
            <div className="gallery-frame">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div key={s.slug} className="gallery-img"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                  <Image src={`/images/studio/${s.slug}.webp`} alt={`${t.concept} : ${s.name}`} width={1200} height={750} sizes="(max-width: 899px) 100vw, 62vw" priority={active === 0} />
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="gallery-cap"><strong>{s.name}</strong><span>{t.concept} · {s.domain}</span></p>
          </Reveal>
        </div>
        {/* Mobile : toutes les maquettes l'une sous l'autre. */}
        <ul className="studio-grid">
          {studio.map((it) => (
            <li key={it.slug} className="shot-wrap">
              <div className="gallery-frame"><Image src={`/images/studio/${it.slug}.webp`} alt={`${t.concept} : ${it.name}`} width={1200} height={750} sizes="100vw" /></div>
              <p className="gallery-cap"><strong>{it.name}</strong><span>{it[locale]}</span></p>
            </li>
          ))}
        </ul>
        <div className="studio-foot">
          <p className="note">* {t.note}</p>
          <a className="link-arrow" href="#contact">{t.cta} <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
