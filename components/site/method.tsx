'use client';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { useRef, useState } from 'react';
import { pipeline } from '@/data/journey';
import { dict, skillLabel, type Locale } from '@/lib/i18n';
import { SectionHead } from './reveal';
import { useMedia, useReduce } from './use-media';

/**
 * Pipeline Donnée → Modèle → Produit. Sur ordinateur, la section reste épinglée sur une courte distance
 * (≈ 170 % de l'écran) : le trait qui relie les étapes avance avec le défilement et allume chaque étape.
 * Sur mobile ou avec « réduire les animations », tout est affiché d'emblée, sans épinglage.
 */
export function Method({ locale }: { locale: Locale }) {
  const t = dict[locale].method;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduce();
  const desktop = useMedia('(min-width: 900px)', true);
  const scrubbed = desktop && !reduce;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const [step, setStep] = useState(scrubbed ? -1 : 2);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (!scrubbed) return;
    setStep(v < 0.12 ? -1 : v < 0.42 ? 0 : v < 0.72 ? 1 : 2);
  });
  const active = (i: number) => !scrubbed || step >= i;

  return (
    <section className={`method${scrubbed ? ' is-scrubbed' : ''}`} id="methode" ref={ref}>
      <div className="method-sticky">
        <div className="shell">
          <SectionHead index={t.index} title={t.title} em={t.titleEm} lead={t.lead} />
          <div className="pipeline">
            <div className="pipeline-rail" aria-hidden="true">
              <motion.span className="pipeline-fill" style={{ scaleX: scrubbed ? line : 1, scaleY: scrubbed ? 1 : 1 }} />
            </div>
            <ol className="stages">
              {pipeline.map((stage, i) => {
                const s = t.stages[stage.key];
                return (
                  <li key={stage.key} className={`stage${active(i) ? ' is-on' : ''}`}>
                    <span className="node" aria-hidden="true" />
                    <p className="stage-n mono">0{i + 1} / 03</p>
                    <h3>{s.name}</h3>
                    <p className="stage-verb">{s.verb}</p>
                    <ul className="chips">
                      {stage.solid.map((k) => <li key={k} className="chip mono">● {skillLabel(k, locale)}</li>)}
                      {stage.growing.map((k) => <li key={k} className="chip chip-growing mono">○ {skillLabel(k, locale)}</li>)}
                    </ul>
                  </li>
                );
              })}
            </ol>
            <p className="legend mono"><span>● {t.solid}</span><span>○ {t.growing}</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
