'use client';
import { ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { useState } from 'react';
import { useReduce } from './use-media';
import { dict, type Locale } from '@/lib/i18n';
import { Reveal } from './reveal';

const email = 'loyipeniel69@gmail.com';

export function Contact({ locale }: { locale: Locale }) {
  const t = dict[locale].contact;
  const [copied, setCopied] = useState(false);
  const reduce = useReduce();
  // Deux halos (orange chaud, bleu froid) qui respirent et suivent très légèrement le pointeur.
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 40, damping: 20 }), y = useSpring(my, { stiffness: 40, damping: 20 });
  const bx = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });
  function move(e: React.PointerEvent) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    mx.set(px * 50); my.set(py * 36); bx.set(px * -36);
  }
  async function copy() {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  }
  return (
    <section className="contact" id="contact" onPointerMove={move}>
      <div className="contact-halos" aria-hidden="true">
        <motion.span className="halo halo-warm" style={{ x, y }} />
        <motion.span className="halo halo-cool" style={{ x: bx }} />
      </div>
      <p className="contact-note" aria-hidden="true">Code<br />Build<br />Impact</p>
      <div className="shell">
        <Reveal as="p" className="index mono">{t.index}</Reveal>
        <Reveal delay={0.05}><h2 className="serif-title">{t.title} <em>{t.titleEm}</em></h2></Reveal>
        <Reveal delay={0.1} as="p" className="lead">{t.lead}</Reveal>
        <Reveal delay={0.15} className="mail-row">
          <a className="mail" href={`mailto:${email}`}>{email}</a>
          <button type="button" className="icon-btn icon-btn-lg" onClick={copy} aria-label={copied ? t.copied : t.copy} title={t.copy}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={copied ? 'ok' : 'copy'} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.15 }} style={{ display: 'grid' }}>
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <span className="sr-only" aria-live="polite">{copied ? t.copied : ''}</span>
        </Reveal>
        <Reveal delay={0.2} className="socials">
          <a href="https://www.linkedin.com/in/peniel-loyi-010b82232/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={16} /></a>
          <a href="https://github.com/Elitenimro203" target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={16} /></a>
        </Reveal>
      </div>
    </section>
  );
}
