import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Lock } from 'lucide-react';
import { missingFields, projects, type Project } from '@/data/projects';
import { dict, paths, type Locale } from '@/lib/i18n';
import { Footer } from './footer';
import { GreenGrowLive } from './greengrow-live';
import { VigieLive } from './vigie-live';
import { Header } from './header';
import { ProjectVisual } from './project-visual';
import { Reveal } from './reveal';

export function ProjectPage({ project, locale }: { project: Project; locale: Locale }) {
  const t = dict[locale].project;
  const w = dict[locale].work;
  const pt = project[locale];
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const missing = process.env.NODE_ENV !== 'production' ? missingFields(project, locale) : [];
  const other: Locale = locale === 'fr' ? 'en' : 'fr';
  // GreenGrow et Vigie des Eaux : la démo jouable remplace l'illustration, en grand sous le titre.
  const live = project.slug === 'greengrow' || project.slug === 'vigie-des-eaux';

  return (
    <>
      <Header locale={locale} altHref={paths.project(other, project.slug)} sections={false} />
      <main id="contenu" className="project-page">
        <section className="shell p-hero">
          <Link className="link-arrow back mono" href={`${paths.home(locale)}#experiences`}><ArrowLeft size={14} /> {t.back}</Link>
          <div className="p-hero-grid">
            <div>
              <Reveal as="p" className="index mono">{w.exp}-{project.number} · {pt.category}</Reveal>
              <Reveal delay={0.05}><h1>{project.name}</h1></Reveal>
              <Reveal delay={0.1} as="p" className="lead">{pt.description}</Reveal>
            </div>
            {!live && <div className="p-visual"><ProjectVisual kind={project.visual} /></div>}
          </div>
          {project.slug === 'greengrow' && <div className="p-live vt-gg"><GreenGrowLive locale={locale} /></div>}
          {project.slug === 'vigie-des-eaux' && <div className="p-live vt-vg"><VigieLive locale={locale} /></div>}
        </section>

        <div className="shell p-body">
          <article className="p-main">
            {missing.length > 0 && (
              <aside className="draft-note mono" role="note"><strong>{t.draft}</strong> {t.draftNote} : {missing.join(', ')}.</aside>
            )}
            <Reveal as="div" className="p-block"><h2 className="mono">01 · {t.context}</h2><p>{pt.context}</p></Reveal>
            {pt.role && <Reveal className="p-block"><h2 className="mono">02 · {t.role}</h2><p>{pt.role}</p></Reveal>}
            {pt.metrics.length > 0 && (
              <Reveal className="p-block"><h2 className="mono">03 · {t.results}</h2>
                <dl className="metrics">{pt.metrics.map((m) => <div key={m.label}><dt>{m.value}</dt><dd>{m.label}</dd></div>)}</dl>
              </Reveal>
            )}
            {pt.learned.length > 0 && (
              <Reveal className="p-block"><h2 className="mono">04 · {t.learned}</h2><ul className="learned">{pt.learned.map((l) => <li key={l}>{l}</li>)}</ul></Reveal>
            )}
            {project.screenshots.length > 0 && (
              <div className="p-block"><h2 className="mono">{t.shots}</h2>
                <div className="p-shots">{project.screenshots.map((s) => <figure key={s.src}><Image src={s.src} alt={s.alt} width={1280} height={800} sizes="(max-width: 900px) 100vw, 760px" /></figure>)}</div>
              </div>
            )}
          </article>

          <aside className="p-aside mono" aria-label={project.name}>
            <dl>
              <div><dt>{t.status}</dt><dd>{pt.status}</dd></div>
              {project.year && <div><dt>{t.year}</dt><dd>{project.year}</dd></div>}
              <div><dt>{t.domain}</dt><dd>{pt.category}</dd></div>
              <div><dt>{t.stack}</dt><dd className="chips">{project.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</dd></div>
              <div><dt>{t.code}</dt><dd>
                {project.links.map((l) => (
                  <a key={l.href} className="link-arrow small" href={l.href} target="_blank" rel="noreferrer">
                    {l.href.includes('github.com') ? <Github size={14} /> : <ArrowUpRight size={14} />} {l.href.includes('github.com') ? 'GitHub' : l.label}
                  </a>
                ))}
                {project.privateRepo && <span className="muted"><Lock size={12} /> {t.private}</span>}
                {project.links.length === 0 && !project.privateRepo && <span className="muted">{t.soon}</span>}
              </dd></div>
            </dl>
          </aside>
        </div>

        <nav className="shell p-next" aria-label={t.next}>
          <Link href={paths.project(locale, next.slug)}>
            <span className="mono">{t.next} · {w.exp}-{next.number}</span>
            <strong>{next.name} <ArrowRight size={28} /></strong>
          </Link>
        </nav>
      </main>
      <Footer locale={locale} />
    </>
  );
}
