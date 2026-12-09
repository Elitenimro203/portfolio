'use client';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeToggle({ labels }: { labels: { dark: string; light: string } }) {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === 'dark'); }, []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch {}
  }
  return <button type="button" className="icon-btn" onClick={toggle} aria-label={dark ? labels.light : labels.dark} title={dark ? labels.light : labels.dark}>{dark ? <Sun size={16} /> : <Moon size={16} />}</button>;
}
