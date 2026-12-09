'use client';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef, useState } from 'react';
import { studio, type StudioItem } from '@/data/studio';
import { dict, type Locale } from '@/lib/i18n';
import { Reveal, SectionHead } from './reveal';
import { useMedia, useReduce } from './use-media';

const n = studio.length;
// Fenêtre de défilement pendant laquelle la carte i (i ≥ 1) monte se poser sur la pile.
const win = (i: number) => { const span = 0.86 / (n - 1); const start = 0.06 + (i - 1) * span; return [start, start + span] as const; };

function Shot({ s, locale, concept }: { s: StudioItem; locale: Locale; concept: string }) {
  return (
    <>
      <div className="shot-bar mono" aria-hidden="true"><i /><i /><i /><span>{s.domain}</span></div>
      <div className="shot-img"><Image src={`/images/studio/${s.slug}.webp`} alt={`${concept} : ${s.name}`} width={1200} height={750} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 56vw" /></div>
      <div className="shot-cap"><strong>{s.name}</strong><span className="mono">{s[locale]}</span></div>
    </>
  );
}

/** Une carte de la pile : elle monte depuis le bas, puis recule un peu à chaque carte qui se pose dessus. */
function StackCard({ i, p, children }: { i: number; p: MotionValue<number>; children: React.ReactNode }) {
  const [a, b] = i === 0 ? [0, 0] : win(i);
  const y = useTransform(p, i === 0 ? [0, 1] : [a, b], i === 0 ? ['0%', '0%'] : ['118%', '0%']);
  const last = win(n - 1)[1];
  const depth = n - 1 - i;
  const scale = useTransform(p, [b, last], [1, 1 - depth * 0.035]);
  const lift = useTransform(p, [b, last], [0, -depth * 18]);
  const dim = useTransform(p, [b, last], [0, depth * 0.07]);
  return (
    <motion.div className="stack-card" style={{ y, zIndex: i + 1 }}>
      <motion.div className="shot" style={{ scale, y: lift }}>
        {children}
        <motion.span className="shot-dim" style={{ opacity: dim }} aria-hidden="true" />
      </motion.div>
    </motion.div>
  );
}

export function Studio({ locale }: { locale: Locale }) {
  const t = dict[locale].studio;
  const reduce = useReduce();
  const desktop = useMedia('(min-width: 900px)', true);
  const stacked = desktop && !reduce;
  const ref = useRef<HTMLElement>(null);
  // Épinglage court (≈ 180 % de l'écran) : les maquettes s'empilent au lieu de défiler une par une.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    let k = 0;
    for (let i = 1; i < n; i++) if (v >= (win(i)[0] + win(i)[1]) / 2) k = i;
    setActive(k);
  });

  const foot = (
    <div className="studio-foot">
      <p className="mono note">* {t.note}</p>
      <a className="link-arrow" href="#contact">{t.cta} <ArrowRight size={16} /></a>
    </div>
  );

  if (stacked) {
    return (
      <section className="studio is-stacked" id="studio" ref={ref}>
        <div className="studio-sticky">
          <div className="shell studio-layout">
            <div className="studio-side">
              <SectionHead index={t.index} title={t.title} em={t.titleEm} lead={t.lead} />
              <Reveal className="stack-count">
                <span className="mono">{String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
                <strong key={active}>{studio[active].name}</strong>
                <span className="mono muted">{studio[active][locale]}</span>
              </Reveal>
              {foot}
            </div>
            <div className="stack" aria-label={t.index}>
              {studio.map((s, i) => (
                <StackCard key={s.slug} i={i} p={scrollYProgress}><Shot s={s} locale={locale} concept={t.concept} /></StackCard>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="studio" id="studio">
      <div className="shell">
        <SectionHead index={t.index} title={t.title} em={t.titleEm} lead={t.lead} />
        <ul className="studio-grid">
          {studio.map((s, i) => (
            <motion.li key={s.slug} className="shot-wrap" initial={reduce ? false : 'hidden'} whileInView="shown" viewport={{ once: true, amount: 0.25 }}>
              <motion.div className="shot" variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }}
                transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: [0.77, 0, 0.18, 1] }}>
                <Shot s={s} locale={locale} concept={t.concept} />
              </motion.div>
            </motion.li>
          ))}
        </ul>
        {foot}
      </div>
    </section>
  );
}
