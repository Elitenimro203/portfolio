'use client';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';

type Anchor = { x: number; y: number; size: number; at: number };

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * « Fil orange » : le cercle orange du hero, c'est l'idée. Au défilement, il quitte la composition
 * et va se poser sur chaque élément marqué `data-orb` (le point final d'un titre, le soleil du parcours…),
 * comme une idée qui devient une solution. Désactivé sur mobile et avec « réduire les animations » :
 * les points restent alors affichés à leur place.
 */
export function Orb() {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const [anchors, setAnchors] = useState<Anchor[]>([]);
  const { scrollY } = useScroll();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1051px)');
    const update = () => setOn(mq.matches && !reduce);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [reduce]);

  useEffect(() => {
    document.documentElement.classList.toggle('orb-on', on);
    if (!on) return;
    const measure = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-orb]'));
      const max = document.documentElement.scrollHeight - innerHeight;
      setAnchors(els.map((el, i) => {
        // Position dans la page sans les transformations en cours (apparitions, mise à l'échelle).
        let left = 0, top = 0, node: HTMLElement | null = el;
        while (node) { left += node.offsetLeft; top += node.offsetTop; node = node.offsetParent as HTMLElement | null; }
        const r = { left, top, width: el.offsetWidth, height: el.offsetHeight };
        const y = r.top + r.height / 2;
        // Moment où le cercle est posé : l'élément est au centre de l'écran (le premier est posé dès le départ).
        const at = i === 0 ? 0 : Math.min(max, Math.max(0, y - innerHeight * 0.55));
        return { x: r.left + r.width / 2, y, size: r.width, at };
      }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); document.documentElement.classList.remove('orb-on'); };
  }, [on]);

  // Position (dans la page) interpolée entre deux points d'ancrage, avec un temps de pause sur chacun.
  const pos = (v: number) => {
    const a = anchors;
    if (a.length === 0) return { x: 0, y: 0, size: 0 };
    if (v <= a[0].at) return a[0];
    for (let i = 0; i < a.length - 1; i++) {
      const from = a[i], to = a[i + 1];
      if (v <= to.at) {
        const span = Math.max(1, to.at - from.at);
        const hold = 0.18; // part du trajet pendant laquelle le cercle reste posé
        const t = Math.min(1, Math.max(0, ((v - from.at) / span - hold) / (1 - 2 * hold)));
        const k = ease(t);
        return { x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k, size: from.size + (to.size - from.size) * k };
      }
    }
    return a[a.length - 1];
  };

  const x = useTransform(scrollY, (v) => { const p = pos(v); return p.x - p.size / 2; });
  const y = useTransform(scrollY, (v) => { const p = pos(v); return p.y - p.size / 2 - v; });
  const size = useTransform(scrollY, (v) => pos(v).size);

  if (!on || anchors.length === 0) return null;
  return (
    <motion.span className="orb-pos" aria-hidden="true" style={{ x, y, width: size, height: size }}>
      {/* Entrée : le cercle apparaît d'un rebond, puis il voyagera avec le défilement. */}
      <motion.span className="orb" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.1, type: 'spring', stiffness: 260, damping: 16 }} />
    </motion.span>
  );
}
