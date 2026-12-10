import { GeistMono } from 'geist/font/mono';
import { GeistSans } from 'geist/font/sans';
import { Fraunces } from 'next/font/google';

// Fraunces : la police d'affichage déjà choisie pour Yiri.
const fraunces = Fraunces({ subsets: ['latin'], weight: ['300', '400'], style: ['normal', 'italic'], variable: '--font-fraunces', display: 'swap' });
import type { Locale } from '@/lib/i18n';
import { MotionRoot } from './motion-root';

// Applique le thème enregistré avant le premier rendu, pour éviter un flash clair → sombre.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`;

export function RootHtml({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={`${GeistSans.variable} ${GeistMono.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><MotionRoot>{children}</MotionRoot></body>
    </html>
  );
}
