import type { Metadata } from 'next';
import '../globals.css';
import { RootHtml } from '@/components/site/root-html';
import { dict } from '@/lib/i18n';

export const metadata: Metadata = {
  title: dict.fr.meta.title,
  description: dict.fr.meta.description,
  alternates: { canonical: '/', languages: { fr: '/', en: '/en' } },
  openGraph: { title: dict.fr.meta.title, description: dict.fr.meta.description, locale: 'fr_FR', type: 'website' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml locale="fr">{children}</RootHtml>;
}
