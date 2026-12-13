'use client';

import type { Project } from '@/src/lib/projects-data';
import { Github, ExternalLink, ArrowLeft, FileText } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { ThemeToggle } from '@/src/components/ThemeToggle';

export default function ProjectCaseStudyView({ project }: { project: Project }) {
  const { language, setLanguage } = useLanguage();

  return (
    <main className="min-h-screen text-text-primary bg-brand pb-20">
      <nav className="sticky top-0 z-50 glass-nav border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
            href="/projects"
            className="flex items-center gap-2 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>{language === 'bn' ? 'সব প্রজেক্ট' : 'All Projects'}</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
              className="px-2.5 py-1.5 rounded-md text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-surface-subtle transition-colors"
            >
              {language === 'en' ? 'বাংলা' : 'EN'}
            </button>

            <ThemeToggle />

            {project.links.github && project.links.github !== '#' && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 rounded-md border border-border bg-surface flex items-center justify-center text-text-muted hover:text-text-primary hover:border-border-hover transition-colors"
                aria-label="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
            )}

            {project.links.live && project.links.live !== '#' && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs py-1.5 px-3"
              >
                <span>{language === 'bn' ? 'লাইভ সাইট' : 'Live Site'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-12 pb-8 sm:pt-16 sm:pb-10 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-2 mb-3 text-xs font-mono">
            <span className="text-accent">
              {language === 'bn' && project.bn ? project.bn.niche : project.niche}
            </span>
            <span className="text-text-muted">&middot;</span>
            <span className="text-text-muted">
              {language === 'bn' && project.bn ? project.bn.period : project.period}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-text-primary leading-tight mb-4">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-text-secondary max-w-3xl leading-relaxed mb-6">
            {language === 'bn' && project.bn ? project.bn.description : project.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="pill-badge-neutral">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Cover Screenshot */}
      <section className="px-4 sm:px-6 pb-12">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-xl border border-border overflow-hidden bg-surface-subtle">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Overview & Highlights */}
      <section className="px-4 sm:px-6 py-10 border-t border-border">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-5">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
                {language === 'bn' ? 'আমার ভূমিকা' : 'My Role'}
              </h2>
              <p className="text-sm text-text-secondary leading-relaxed">
                {language === 'bn' && project.bn ? project.bn.role : project.role}
              </p>
            </div>

            {project.team_members && project.team_members.length > 0 && (
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-1.5">
                  Team
                </h2>
                <p className="text-sm text-text-secondary">{project.team_members.join(', ')}</p>
              </div>
            )}

            {project.reportUrl && (
              <div>
                <a
                  href={project.reportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-xs py-1.5 px-3"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Thesis Report (PDF)</span>
                </a>
              </div>
            )}
          </div>

          <div className="md:col-span-7">
            <h2 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-3">
              {language === 'bn' ? 'মূল বৈশিষ্ট্য' : 'Key Highlights'}
            </h2>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              {(language === 'bn' && project.bn ? project.bn.highlights : project.highlights).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="size-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Curated Screenshots */}
      {project.gallery.length > 0 && (
        <section className="px-4 sm:px-6 py-10 max-w-5xl mx-auto border-t border-border">
          <h2 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-6">
            {language === 'bn' ? 'স্ক্রিনশট' : 'Screenshots'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.gallery.map((item, idx) => (
              <figure key={idx} className="editorial-card overflow-hidden">
                <div className="aspect-[16/10] bg-surface-subtle border-b border-border overflow-hidden">
                  <img
                    src={item.url}
                    alt={item.description}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs text-text-secondary">
                  {item.description}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Simple Footer Nav */}
      <section className="px-4 sm:px-6 pt-8 max-w-5xl mx-auto border-t border-border flex items-center justify-between text-sm">
        <Link
          href="/projects"
          className="text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'bn' ? 'সব প্রজেক্ট' : 'All Projects'}</span>
        </Link>
        <Link
          href="/#contact"
          className="font-medium text-accent hover:underline"
        >
          {language === 'bn' ? 'যোগাযোগ করুন' : 'Get in touch'} &rarr;
        </Link>
      </section>
    </main>
  );
}
