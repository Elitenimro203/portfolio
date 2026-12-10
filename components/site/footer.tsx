'use client';
import { ArrowUp } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useReduce } from './use-media';
import { dict, type Locale } from '@/lib/i18n';
import { Monogram } from './monogram';

export function Footer({ locale }: { locale: Locale }) {
  const t = dict[locale].footer;
  const [time, setTime] = useState('');
  const reduce = useReduce();
  const nameRef = useRef<HTMLDivElement>(null);
  const seen = useInView(nameRef, { once: true, amount: 0.6 });
  const letters = ['P', 'e', 'n', 'ı', 'e', 'l'];
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Abidjan' });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [locale]);
  return (
    <footer className="site-footer">
      {/* Signature de fin : le prénom en grand, et la boule orange du site d'origine qui tombe pour devenir le point du i. */}
      <div className="sign-name" ref={nameRef} aria-label="Peniel" role="img">
        <span className="sign-name-word" aria-hidden="true">
          {letters.map((c, i) => (
            <motion.span key={i} className={c === 'ı' ? 'li li-i' : 'li'}
              initial={reduce ? false : { y: '105%' }} animate={seen || reduce ? { y: '0%' } : undefined}
              transition={{ duration: 1.1, delay: i * 0.06, ease: [0.2, 0.8, 0.1, 1] }}>
              {c}
              {c === 'ı' && (
                <motion.i className="ball"
                  initial={reduce ? false : { y: '-3em', opacity: 0 }}
                  animate={seen || reduce ? { y: ['-3em', '0em', '-0.06em', '0em'], opacity: 1 } : undefined}
                  transition={{ duration: 1.1, delay: 0.9, times: [0, 0.7, 0.82, 1], ease: 'easeIn' }} />
              )}
            </motion.span>
          ))}
        </span>
      </div>
      <div className="shell footer-row">
        <span className="brand"><Monogram size={26} animate={false} /><span className="mono">© 2026 LOYI Peniel</span></span>
        <span className="mono muted">{t.line}</span>
        <span className="mono muted">{t.local} · {time || '--:--'} GMT</span>
        <a className="mono to-top" href="#contenu">{t.top} <ArrowUp size={14} /></a>
      </div>
    </footer>
  );
}
