'use client';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useReduce } from './use-media';
import { studio } from '@/data/studio';
import { dict, type Locale } from '@/lib/i18n';
import { SectionHead } from './reveal';

export function Studio({ locale }: { locale: Locale }) {
  const t = dict[locale].studio;
  const reduce = useReduce();
  return (
    <section className="studio" id="studio">
      <div className="shell">
        <SectionHead index={t.index} title={t.title} em={t.titleEm} lead={t.lead} />
        <ul className="studio-grid">
          {studio.map((s, i) => (
            <motion.li key={s.slug} className="shot-wrap" initial={reduce ? false : 'hidden'} whileInView="shown" viewport={{ once: true, amount: 0.25 }}>
              {/* Le volet s'ouvre de bas en haut : la maquette se « développe » comme un tirage. */}
              <motion.div className="shot" variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }}
                transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: [0.77, 0, 0.18, 1] }}>
              <div className="shot-bar mono" aria-hidden="true"><i /><i /><i /><span>{s.domain}</span></div>
              <div className="shot-img"><Image src={`/images/studio/${s.slug}.webp`} alt={`${t.concept} : ${s.name}`} width={1200} height={750} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 30vw" /></div>
              <div className="shot-cap"><strong>{s.name}</strong><span className="mono">{s[locale]}</span></div>
              </motion.div>
            </motion.li>
          ))}
        </ul>
        <div className="studio-foot">
          <p className="mono note">* {t.note}</p>
          <a className="link-arrow" href="#contact">{t.cta} <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
