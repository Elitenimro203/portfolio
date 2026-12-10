import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectPage } from '@/components/site/project-page';
import { getProject, projects } from '@/data/projects';
import { paths } from '@/lib/i18n';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name} — LOYI Peniel`,
    description: p.en.description,
    alternates: { languages: { fr: paths.project('fr', slug), en: paths.project('en', slug) } },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  return <ProjectPage project={p} locale="en" />;
}
