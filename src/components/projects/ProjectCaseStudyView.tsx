'use client';

import type { Project } from '@/src/lib/projects-data';
import {
  Github,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  Shield,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { ThemeToggle } from '@/src/components/ThemeToggle';

export default function ProjectCaseStudyView({ project }: { project: Project }) {
  const { language, setLanguage } = useLanguage();

  return (
    <main className="min-h-screen text-text-primary bg-brand pb-24">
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
                <span>Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </nav>

      <section className="pt-12 pb-10 sm:pt-16 sm:pb-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-2.5 mb-4 text-xs font-mono">
            <span className="text-accent">{project.niche}</span>
            <span className="text-text-muted">&middot;</span>
            <span className="text-text-muted">{project.period}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-text-primary leading-tight mb-5">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-text-secondary max-w-3xl leading-relaxed mb-7">
            {project.description}
          </p>

          {project.impact && (
            <div className="p-4 rounded-lg border border-border bg-surface max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-wider text-accent block mb-1">
                Outcome
              </span>
              <p className="text-sm font-medium text-text-primary">{project.impact}</p>
            </div>
          )}
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-14">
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

      <section className="px-4 sm:px-6 py-12 border-t border-border">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-text-muted block mb-3">
                Tech Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {(project.full_stack_details ?? project.tags).map((tech) => (
                  <span key={tech} className="pill-badge-neutral text-xs py-1 px-2.5">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.role && (
              <div className="editorial-card p-5">
                <span className="text-xs font-mono uppercase tracking-wider text-text-muted block mb-2">
                  What I Built
                </span>
                <p className="text-sm text-text-secondary leading-relaxed">{project.role}</p>
              </div>
            )}

            {project.team_members && project.team_members.length > 0 && (
              <div className="editorial-card p-5">
                <span className="text-xs font-mono uppercase tracking-wider text-text-muted block mb-3">
                  Team
                </span>
                <div className="flex flex-col gap-2">
                  {project.team_members.map((member) => (
                    <div key={member} className="text-sm text-text-primary font-medium">
                      {member}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.publications && project.publications.length > 0 && (
              <div className="editorial-card p-5">
                <span className="text-xs font-mono uppercase tracking-wider text-accent block mb-3">
                  Publications
                </span>
                <div className="flex flex-col gap-3">
                  {project.publications.map((pub) => (
                    <a
                      key={pub.url}
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-3 rounded-lg border border-border bg-surface-subtle hover:border-border-hover transition-colors"
                    >
                      <span className="text-sm font-medium text-text-primary group-hover:text-accent transition-colors block mb-1">
                        {pub.title}
                      </span>
                      <span className="text-xs text-text-muted">{pub.venue}</span>
                    </a>
                  ))}

                  {project.slug === 'certichain' && (
                    <a
                      href="/certichain/CertiChain_Thesis_Report.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-3 rounded-lg border border-border bg-surface-subtle hover:border-border-hover transition-colors"
                    >
                      <span className="text-sm font-medium text-text-primary group-hover:text-accent transition-colors block mb-1">
                        Full Thesis Report
                      </span>
                      <span className="text-xs text-text-muted">
                        Complete thesis book with system design and evaluation
                      </span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-6">
            {project.features_detailed ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {project.features_detailed.map((cat) => (
                  <div key={cat.category} className="editorial-card p-5">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-accent mb-3">
                      {cat.category}
                    </h3>
                    <ul className="space-y-2 text-sm text-text-secondary">
                      {cat.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="editorial-card p-6">
                <h3 className="text-xs font-mono uppercase tracking-wider text-accent mb-4">
                  Key Features
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-text-secondary">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.security_highlights && (
              <div className="editorial-card p-6">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent mb-4">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Security Highlights</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.security_highlights.map((sec) => (
                    <div key={sec} className="flex items-start gap-2 text-sm text-text-secondary">
                      <span className="size-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      <span>{sec}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {project.gallery && project.gallery.length > 0 && (
        <section className="px-4 sm:px-6 py-12 max-w-5xl mx-auto border-t border-border">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-text-primary mb-1">
              Screenshots
            </h2>
            <p className="text-sm text-text-secondary">
              A closer look at the screens and user flows.
            </p>
          </div>

          <div className="space-y-10">
            {project.gallery.map((item, idx) => (
              <div key={idx} className="editorial-card p-4 sm:p-5 overflow-hidden">
                <img
                  src={item.url}
                  alt={item.description}
                  className="w-full h-auto rounded-lg object-cover mb-3.5 border border-border"
                  loading="lazy"
                />
                <div className="flex items-start gap-3">
                  <span className="pill-badge-neutral shrink-0">
                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </span>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="px-4 sm:px-6 pt-8">
        <div className="max-w-5xl mx-auto text-center p-8 sm:p-10 rounded-xl border border-border bg-surface">
          <h2 className="text-xl sm:text-2xl font-semibold text-text-primary mb-2">
            Want to build something similar?
          </h2>
          <p className="text-text-secondary text-sm max-w-md mx-auto mb-6">
            Send a message and let&apos;s talk about your project.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/#contact" className="btn-primary w-full sm:w-auto">
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {project.links.live && project.links.live !== '#' && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full sm:w-auto"
              >
                <span>Open Live Site</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
