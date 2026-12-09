'use client';
import { useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

export function useMedia(query: string, fallback = false) {
  const [match, setMatch] = useState(fallback);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return match;
}

/**
 * Préférence « réduire les animations », lue seulement après l'hydratation :
 * le premier rendu est identique côté serveur et côté client (pas d'erreur d'hydratation).
 */
export function useReduce() {
  const pref = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? !!pref : false;
}
