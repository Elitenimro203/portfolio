'use client';
import Link from 'next/link';
import { Download, Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { site } from '@/data/site';
import { dict, paths, type Locale } from '@/lib/i18n';
import { ThemeToggle } from '../theme-toggle';
import { Monogram } from './monogram';

type Props = { locale: Locale; altHref: string; sections?: boolean };

export function Header({ locale, altHref, sections = true }: Props) {
  const t = dict[locale].nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  // Barre de lecture : indique où l'on en est dans la page, rien de plus.
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const home = paths.home(locale);
  const links: [string, string, string][] = [['01', t.method, '#methode'], ['02', t.work, '#experiences'], ['03', t.studio, '#studio'], ['04', t.journal, '#parcours'], ['05', t.contact, '#contact']];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a className="skip-link" href="#contenu">{t.skip}</a>
      <div className="shell header-row">
        <Link href={home} className="brand" aria-label="LOYI Peniel">
          <Monogram />
          <span className="brand-name">LOYI Peniel</span>
        </Link>
        {sections && (
          <nav id="nav-principale" className="nav" aria-label="Navigation">
            {links.map(([n, label, hash]) => (
              <a key={hash} href={`${home === '/' ? '' : home}${hash}`} onClick={() => setOpen(false)}><span className="mono">{n}</span>{label}</a>
            ))}
          </nav>
        )}
        <div className="header-actions">
          <Link className="lang-switch mono" href={altHref} hrefLang={locale === 'fr' ? 'en' : 'fr'} aria-label={t.lang}>{t.langShort}</Link>
          <ThemeToggle labels={{ dark: t.themeDark, light: t.themeLight }} />
          {site.cv.fr && <a className="btn btn-ink btn-sm cv-btn" href={(locale === 'en' && site.cv.en) || site.cv.fr} download><Download size={14} /> {t.cv}</a>}
          {sections && (
            <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-controls="nav-principale" aria-label={open ? t.close : t.menu} onClick={() => setOpen(!open)}>
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          )}
        </div>
      </div>
      <motion.div className="read-progress" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  );
}
