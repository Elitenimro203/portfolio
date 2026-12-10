'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ComponentProps } from 'react';

type VTDocument = Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };

/**
 * Attend que la nouvelle page soit dans le DOM. Pendant une transition de vue, le navigateur suspend
 * requestAnimationFrame : on interroge donc avec setTimeout (URL changée, puis contenu de la page remplacé).
 */
function settled(path: string, before: Element | null) {
  return new Promise<void>((resolve) => {
    const t0 = performance.now();
    const poll = () => {
      const main = document.querySelector('main');
      if ((location.pathname === path && main !== before) || performance.now() - t0 > 1200) setTimeout(resolve, 30);
      else setTimeout(poll, 16);
    };
    poll();
  });
}

/**
 * Lien avec transition de vue : l'élément qui porte un `view-transition-name` sur la page de départ
 * (par exemple la capture de GreenGrow) se transforme en celui qui porte le même nom à l'arrivée
 * (la démo). Sans prise en charge du navigateur, ou avec « réduire les animations », c'est un lien normal.
 */
export function TransitionLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        const doc = document as VTDocument;
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        e.preventDefault();
        const path = new URL(href, location.href).pathname;
        const before = document.querySelector('main');
        doc.startViewTransition(async () => { router.push(href); await settled(path, before); });
      }}
    />
  );
}
