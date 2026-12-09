'use client';
import { type ReactNode, type RefObject } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { BrainCircuit, Code2, Database, Palette } from 'lucide-react';

/*
 * Motion du portfolio : une seule idée, le flux.
 * Une donnée part d'une source, traverse des étapes et arrive à un résultat.
 * Chaque animation ci-dessous raconte ce flux, et rien d'autre.
 * Toutes respectent prefers-reduced-motion (rendu statique, contenu visible).
 */

/** Barre de lecture : la page se lit comme un flux, de la source au contact. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/**
 * Mot-clé souligné qui se trace à l'apparition du titre.
 * Hérite de l'état « visible » du bloc parent (reveal) ; `standalone` pour le hero.
 */
export function Mark({ children, standalone = false, delay = 0.25 }: { children: ReactNode; standalone?: boolean; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <em className="mark is-static">{children}</em>;
  const variants = { hidden: { backgroundSize: '0% 0.12em' }, visible: { backgroundSize: '100% 0.12em' } };
  const transition = { duration: 0.7, delay, ease: [0.65, 0, 0.35, 1] as const };
  return standalone
    ? <motion.em className="mark" initial="hidden" animate="visible" variants={variants} transition={transition}>{children}</motion.em>
    : <motion.em className="mark" variants={variants} transition={transition}>{children}</motion.em>;
}

const steps = [
  { label: 'Développement', Icon: Code2 },
  { label: 'Données', Icon: Database },
  { label: 'IA en exploration', Icon: BrainCircuit, growing: true },
];

/**
 * Le parcours en pipeline : développement → données → IA.
 * Les liaisons se tracent une fois, puis un paquet de données circule (CSS, coupé si mouvement réduit).
 * L'étape IA reste en pointillés : en exploration, comme dans les compétences.
 */
export function HeroPipeline() {
  const reduce = useReducedMotion();
  const node = { hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0 } };
  const link = { hidden: { scaleX: 0 }, visible: { scaleX: 1 } };
  return (
    <motion.div
      className="discipline-list hero-pipeline"
      initial={reduce ? false : 'hidden'}
      animate="visible"
      transition={{ delayChildren: 0.55, staggerChildren: 0.22 }}
      aria-label="Parcours : développement, puis données, puis intelligence artificielle en exploration ; et design produit"
    >
      <span className="pipeline-track">
        {steps.map(({ label, Icon, growing }, i) => (
          <span className="pipeline-step" key={label}>
            {i > 0 && (
              <motion.span className="pipeline-link" variants={link} transition={{ duration: 0.45, ease: 'easeOut' }} aria-hidden="true">
                <span className="pipeline-packet" style={{ animationDelay: `${2 + i * 0.9}s` }} />
              </motion.span>
            )}
            <motion.span className={growing ? 'pipeline-node is-growing' : 'pipeline-node'} variants={node} transition={{ duration: 0.35 }}>
              <Icon /> {label}
            </motion.span>
          </span>
        ))}
      </span>
      <motion.span className="pipeline-aside" variants={node} transition={{ duration: 0.35 }}><Palette /> Design produit</motion.span>
    </motion.div>
  );
}

/**
 * Rail de la chronologie, rempli au fil du défilement :
 * le parcours se lit comme une progression, pas comme une liste.
 */
export function TimelineRail({ target }: { target: RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ target, offset: ['start 75%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  return (
    <span className="timeline-rail" aria-hidden="true">
      <motion.span className="timeline-rail-fill" style={{ scaleY }} />
    </span>
  );
}
