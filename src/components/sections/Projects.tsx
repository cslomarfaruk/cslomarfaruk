'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { cn } from '@/src/lib/utils';
import { PROJECTS } from '@/src/lib/projects-data';

export default function Projects() {
  const { t, language } = useLanguage();
  const [featured, ...otherProjects] = PROJECTS;

  return (
    <section
      id="projects"
      className="px-4 sm:px-6 py-16 sm:py-24 max-w-5xl mx-auto border-t border-border relative scroll-mt-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <span className="eyebrow-label mb-3">{t.projects.tagline}</span>
          <h2
            className={cn(
              'text-2xl sm:text-4xl font-bold tracking-tight text-text-primary',
              language === 'bn' ? 'leading-snug' : 'leading-tight'
            )}
          >
            {t.projects.headline_pt1}{' '}
            <span className="text-accent">{t.projects.headline_pt2}</span>
          </h2>
        </div>

        <Link
          href="/projects"
          className="btn-secondary text-xs py-2 px-3.5 self-start sm:self-auto"
        >
          <span>{t.projects.index_btn}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Featured Project */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <Link
          href={`/projects/${featured.slug}`}
          className="editorial-card group overflow-hidden block"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-surface-subtle border-b lg:border-b-0 lg:border-r border-border">
              <img
                src={featured.image}
                alt={featured.title}
                loading="eager"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3 text-xs font-mono">
                  <span className="text-accent">
                    {language === 'bn' && featured.bn ? featured.bn.niche : featured.niche}
                  </span>
                  <span className="text-text-muted">
                    {language === 'bn' && featured.bn ? featured.bn.period : featured.period}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-text-primary mb-3 group-hover:text-accent transition-colors flex items-center justify-between">
                  <span>{featured.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent shrink-0" />
                </h3>

                <p className="text-text-secondary text-sm leading-relaxed mb-6 line-clamp-3">
                  {language === 'bn' && featured.bn ? featured.bn.description : featured.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {featured.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="pill-badge-neutral">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-border text-xs text-text-secondary">
                  {language === 'bn' && featured.bn ? featured.bn.impact : featured.impact}
                </div>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>

      {/* Grid of Other Projects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {otherProjects.slice(0, 3).map((project, index) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06, duration: 0.35 }}
          >
            <Link
              href={`/projects/${project.slug}`}
              className="editorial-card group flex flex-col h-full overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-subtle border-b border-border">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2 text-[11px] font-mono">
                    <span className="text-accent">
                      {language === 'bn' && project.bn ? project.bn.niche : project.niche}
                    </span>
                    <span className="text-text-muted">
                      {language === 'bn' && project.bn ? project.bn.period : project.period}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors flex items-center justify-between gap-2">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent shrink-0" />
                  </h3>

                  <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
                    {language === 'bn' && project.bn ? project.bn.description : project.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-border flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="pill-badge-neutral">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/projects" className="btn-secondary">
          <span>{language === 'bn' ? 'সব প্রজেক্ট দেখুন' : 'See All Projects'}</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
