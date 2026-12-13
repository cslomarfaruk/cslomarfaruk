'use client';

import { motion } from 'motion/react';
import { PROJECTS, type Project } from '@/src/lib/projects-data';
import { Github, ExternalLink, ArrowLeft, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '@/lib/i18n';

export default function ProjectsListView() {
  const { language } = useLanguage();

  return (
    <main className="min-h-screen pt-28 pb-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 sm:mb-14">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-text-muted hover:text-text-primary transition-colors group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>{language === 'bn' ? 'হোম পেজে ফিরে যান' : 'Back to Home'}</span>
            </Link>
          </div>

          <span className="eyebrow-label block mb-3">
            {language === 'bn' ? 'সব প্রজেক্ট' : 'Portfolio'}
          </span>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-text-primary mb-3 leading-tight">
            {language === 'bn' ? 'সব প্রজেক্ট' : 'All Projects'}
          </h1>

          <p className="text-text-secondary max-w-2xl text-sm sm:text-base leading-relaxed">
            {language === 'bn'
              ? 'বাস্তব প্রজেক্ট, গবেষণা এবং ওয়েব অ্যাপ্লিকেশনগুলোর একটি সংকলন।'
              : 'Real-world web apps, AI tools, and research systems I have built.'}
          </p>
        </div>

        <div className="space-y-8">
          {PROJECTS.map((project, index) => (
            <ProjectDetailedCard
              key={project.slug}
              project={project}
              index={index}
              language={language}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

function ProjectDetailedCard({
  project,
  index,
  language,
}: {
  project: Project;
  index: number;
  language: string;
}) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="editorial-card overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div
          className={cn(
            'lg:col-span-7 relative bg-surface-subtle aspect-[16/10] lg:aspect-auto overflow-hidden border-b lg:border-b-0 border-border',
            isEven ? 'lg:border-r' : 'lg:order-2 lg:border-l'
          )}
        >
          <Link href={`/projects/${project.slug}`} className="block w-full h-full group">
            <img
              src={project.image}
              alt={project.title}
              loading={index < 2 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
            />
          </Link>
        </div>

        <div
          className={cn(
            'lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between',
            !isEven && 'lg:order-1'
          )}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5 text-xs font-mono">
              <span className="text-accent">
                {language === 'bn' && project.bn ? project.bn.niche : project.niche}
              </span>
              <span className="text-text-muted">
                {language === 'bn' && project.bn ? project.bn.period : project.period}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold text-text-primary mb-3">
              <Link href={`/projects/${project.slug}`} className="hover:text-accent transition-colors">
                {project.title}
              </Link>
            </h2>

            <p className="text-text-secondary text-sm leading-relaxed mb-5">
              {language === 'bn' && project.bn ? project.bn.description : project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.tags.slice(0, 4).map((tag) => (
                <span key={tag} className="pill-badge-neutral">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border flex flex-wrap items-center gap-2.5">
            <Link
              href={`/projects/${project.slug}`}
              className="btn-primary text-xs py-2 px-3.5"
            >
              <span>{language === 'bn' ? 'বিস্তারিত দেখুন' : 'Case Study'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {project.links.live && project.links.live !== '#' && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs py-2 px-3"
              >
                <span>Live</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.links.github && project.links.github !== '#' && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs py-2 px-2.5 text-text-muted hover:text-text-primary"
                aria-label="GitHub Repository"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
