import { GeistMono } from 'geist/font/mono';
import { GeistSans } from 'geist/font/sans';
import { Herr_Von_Muellerhoff, Newsreader, Nothing_You_Could_Do } from 'next/font/google';
import type { Locale } from '@/lib/i18n';
import { MotionRoot } from './motion-root';

// Applique le thème enregistré avant le premier rendu, pour éviter un flash clair → sombre.
// Serif éditoriale pour les grands titres, signature manuscrite et note à la main (ADN du site d'origine).
const serif = Newsreader({ subsets: ['latin'], axes: ['opsz'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const signature = Herr_Von_Muellerhoff({ subsets: ['latin'], weight: '400', variable: '--font-signature', display: 'swap' });
const hand = Nothing_You_Could_Do({ subsets: ['latin'], weight: '400', variable: '--font-hand', display: 'swap' });

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`;

export function RootHtml({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={`${GeistSans.variable} ${GeistMono.variable} ${serif.variable} ${signature.variable} ${hand.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><MotionRoot>{children}</MotionRoot></body>
    </html>
  );
}
