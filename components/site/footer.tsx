'use client';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { dict, type Locale } from '@/lib/i18n';
import { Monogram } from './monogram';

export function Footer({ locale }: { locale: Locale }) {
  const t = dict[locale].footer;
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Abidjan' });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [locale]);
  return (
    <footer className="site-footer">
      <div className="shell footer-row">
        <span className="brand"><Monogram size={26} animate={false} /><span className="mono">© 2026 LOYI Peniel</span></span>
        <span className="mono muted">{t.line}</span>
        <span className="mono muted">{t.local} · {time || '--:--'} GMT</span>
        <a className="mono to-top" href="#contenu">{t.top} <ArrowUp size={14} /></a>
      </div>
    </footer>
  );
}
