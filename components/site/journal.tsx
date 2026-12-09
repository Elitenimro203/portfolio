'use client';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useReduce } from './use-media';
import { useRef } from 'react';
import { journey } from '@/data/journey';
import { site } from '@/data/site';
import { dict, paths, type Locale } from '@/lib/i18n';
import { Reveal } from './reveal';

export function Journal({ locale }: { locale: Locale }) {
  const t = dict[locale].journal;
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReduce();
  // Le fil du journal se trace au rythme de la lecture.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const thread = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  let lastYear = '';

  return (
    <section className="journal" id="parcours">
      <div className="shell journal-grid">
        <div className="journal-head">
          <Reveal as="p" className="index mono">{t.index}</Reveal>
          <Reveal delay={0.05}><h2>{t.title} <em>{t.titleEm}</em></h2></Reveal>
          {site.cv.fr && (
            <Reveal delay={0.1}>
              <a className="btn btn-ink" href={(locale === 'en' && site.cv.en) || site.cv.fr} download><Download size={15} /> {t.cv}</a>
              {locale === 'en' && !site.cv.en && <p className="mono note">{t.cvNote}</p>}
            </Reveal>
          )}
        </div>
        <ol className="log" ref={ref}>
          <motion.span className="log-thread" style={{ scaleY: reduce ? 1 : thread }} aria-hidden="true" />
          {journey.map((e, i) => {
            const et = e[locale];
            const showYear = e.year !== lastYear;
            lastYear = e.year;
            return (
              <Reveal as="li" key={i} className={`log-item kind-${e.kind}`}>
                {showYear && <span className="log-year mono">{e.year}</span>}
                <span className="log-dot" aria-hidden="true" />
                <p className="log-meta mono"><b>{t.kinds[e.kind]}</b> · {et.period}</p>
                <h3>{et.title}</h3>
                <p className="log-place">{et.place}</p>
                {et.detail && <p className="log-detail">{et.detail}</p>}
                {e.project && <Link className="link-arrow small" href={paths.project(locale, e.project)}>{t.seeProject} <ArrowRight size={14} /></Link>}
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
