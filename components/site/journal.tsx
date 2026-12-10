'use client';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { useReduce } from './use-media';
import { useEffect, useRef, useState } from 'react';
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
  // L'année en grand suit la lecture : elle change quand une nouvelle entrée passe au milieu de l'écran.
  const [year, setYear] = useState(journey[0]?.year ?? '');
  useEffect(() => {
    const items = ref.current?.querySelectorAll<HTMLElement>('[data-year]');
    if (!items) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setYear((e.target as HTMLElement).dataset.year!); }), { rootMargin: '-45% 0px -50% 0px' });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="journal" id="parcours">
      <div className="shell journal-grid">
        <div className="journal-head">
          <Reveal as="p" className="index mono">{t.index}</Reveal>
          <Reveal delay={0.05}><h2>{t.title} <em>{t.titleEm}</em></h2></Reveal>
          <div className="big-year" aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={year} initial={reduce ? { opacity: 0 } : { opacity: 0, y: '40%' }} animate={{ opacity: 1, y: '0%' }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: '-40%' }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>{year}</motion.span>
            </AnimatePresence>
          </div>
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
              <Reveal as="li" key={i} className={`log-item kind-${e.kind}`} data-year={e.year}>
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
