'use client';
import { motion } from 'motion/react';

const ease = [0.22, 1, 0.36, 1] as const;

/** Apparition discrète à l'entrée dans l'écran (une seule fois). */
export function Reveal({ children, delay = 0, className, as = 'div', ...rest }: { children: React.ReactNode; delay?: number; className?: string; as?: 'div' | 'li' | 'p'; [k: `data-${string}`]: string }) {
  const Tag = motion[as];
  return (
    <Tag className={className} {...rest} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay, ease }}>
      {children}
    </Tag>
  );
}

/** En-tête de section : index mono, titre en deux temps, chapeau. */
export function SectionHead({ index, title, em, lead }: { index: string; title: string; em: string; lead?: string }) {
  return (
    <div className="section-head">
      <Reveal as="p" className="index mono">{index}</Reveal>
      <Reveal delay={0.05}><h2>{title} <em>{em}</em></h2></Reveal>
      {lead && <Reveal delay={0.12} as="p" className="lead">{lead}</Reveal>}
    </div>
  );
}
