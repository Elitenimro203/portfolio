'use client';
import { paths, type Locale } from '@/lib/i18n';
import { Contact } from './contact';
import { Footer } from './footer';
import { Header } from './header';
import { Hero } from './hero';
import { Journal } from './journal';
import { Method } from './method';
import { Studio } from './studio';
import { Work } from './work';

export function Home({ locale }: { locale: Locale }) {
  return (
    <>
      <Header locale={locale} altHref={paths.home(locale === 'fr' ? 'en' : 'fr')} />
      <main>
        <Hero locale={locale} />
        <Method locale={locale} />
        <Work locale={locale} />
        <Studio locale={locale} />
        <Journal locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
