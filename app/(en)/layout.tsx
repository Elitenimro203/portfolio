import type { Metadata } from 'next';
import '../globals.css';
import { RootHtml } from '@/components/site/root-html';
import { dict } from '@/lib/i18n';

export const metadata: Metadata = {
  title: dict.en.meta.title,
  description: dict.en.meta.description,
  alternates: { canonical: '/en', languages: { fr: '/', en: '/en' } },
  openGraph: { title: dict.en.meta.title, description: dict.en.meta.description, locale: 'en_US', type: 'website' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml locale="en">{children}</RootHtml>;
}
