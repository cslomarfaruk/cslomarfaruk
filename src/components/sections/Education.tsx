'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import {
  Award,
  FileText,
  BookOpen,
  ArrowUpRight,
  LineChart,
  X,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { cn } from '@/src/lib/utils';

export default function Education() {
  const { t, language } = useLanguage();
  const edu = t.education;
  const [showGraphModal, setShowGraphModal] = useState(false);

  if (!edu) return null;

  return (
    <section
      id="education"
      className="px-4 sm:px-6 py-16 sm:py-24 max-w-5xl mx-auto border-t border-border relative scroll-mt-20"
    >
      <div className="max-w-2xl mb-12">
        <span className="eyebrow-label mb-3">{edu.tagline}</span>
        <h2
          className={cn(
            'text-2xl sm:text-4xl font-bold tracking-tight text-text-primary mb-3',
            language === 'bn' ? 'leading-snug' : 'leading-tight'
          )}
        >
          {edu.headline}
        </h2>
        <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
          {edu.subheadline}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 editorial-card p-6 sm:p-8 flex flex-col justify-between h-full">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-text-muted">
                {edu.duration}
              </span>
              <span className="pill-badge-neutral">{edu.timeline}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold text-text-primary mb-1 tracking-tight">
              {edu.degree}
            </h3>

            <p className="text-sm font-medium text-text-primary mb-0.5">
              {edu.institution}
            </p>

            <p className="text-xs text-text-muted mb-5">{edu.affiliation}</p>

            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-surface-subtle border border-border text-text-primary text-xs font-medium">
                <Award className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>{edu.grade}</span>
              </div>

              <button
                type="button"
                onClick={() => setShowGraphModal(true)}
                className="btn-secondary text-xs py-1.5 px-3 cursor-pointer"
                title="View semester SGPA & CGPA progression chart"
              >
                <LineChart className="w-3.5 h-3.5 text-accent" />
                <span>{edu.graph_btn}</span>
              </button>
            </div>

            <div className="pt-5 border-t border-border">
              <span className="text-xs font-mono uppercase tracking-wider text-text-muted block mb-3">
                {edu.coursework_label}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {edu.coursework.map((course: string) => (
                  <span key={course} className="pill-badge-neutral">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="editorial-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-accent">
                  Capstone Thesis
                </span>
                <span className="text-xs text-text-muted font-mono">2026</span>
              </div>

              <h4 className="text-base sm:text-lg font-semibold text-text-primary mb-2">
                {edu.thesis_title}
              </h4>

              <p className="text-sm text-text-secondary leading-relaxed mb-5">
                {edu.thesis_desc}
              </p>
            </div>

            <div className="pt-4 border-t border-border flex flex-wrap items-center gap-2.5">
              <Link href="/projects/certichain" className="btn-primary text-xs py-1.5 px-3">
                <span>{edu.thesis_link_label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="/certichain/CertiChain_Thesis_Report.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs py-1.5 px-3"
              >
                <BookOpen className="w-3.5 h-3.5 text-text-muted" />
                <span>{edu.thesis_pdf_label}</span>
              </a>
            </div>
          </div>

          <div className="editorial-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-accent">
                  Conference Paper
                </span>
                <span className="text-xs text-text-muted font-mono">ICCIT 2026</span>
              </div>

              <h4 className="text-base sm:text-lg font-semibold text-text-primary mb-2">
                {edu.publication_title}
              </h4>

              <p className="text-sm text-text-secondary leading-relaxed mb-5">
                {edu.publication_desc}
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <a
                href="/certichain/ICCIT_Paper.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs py-1.5 px-3"
              >
                <FileText className="w-3.5 h-3.5 text-text-muted" />
                <span>{edu.publication_link_label}</span>
                <ExternalLink className="w-3 h-3 text-text-muted" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showGraphModal && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowGraphModal(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-3xl rounded-xl border border-border bg-surface p-4 sm:p-6 shadow-soft-lg z-[160]"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <LineChart className="w-4 h-4 text-accent" />
                  <span className="text-sm font-semibold text-text-primary">
                    Academic SGPA & CGPA Progression (8 Semesters)
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowGraphModal(false)}
                  className="size-8 rounded-md border border-border bg-surface-subtle text-text-muted hover:text-text-primary flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-lg overflow-hidden border border-border bg-black/20">
                <img
                  src="/gpa_graph.png"
                  alt="Omar Faruk Semester-wise SGPA and CGPA Progression Graph"
                  className="w-full h-auto object-contain max-h-[70vh]"
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-text-muted">
                <span>Sylhet Engineering College &bull; CSE</span>
                <span className="font-medium text-text-primary">{edu.grade}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
