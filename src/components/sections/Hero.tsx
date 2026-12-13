'use client';

import Image from 'next/image';
import Link from 'next/link';
import { memo } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import photo from '../../dp-new.jpg';
import { useLanguage } from '@/lib/i18n';

export default function Hero() {
  const { t, language } = useLanguage();

  return (
    <section
      id="hero"
      aria-label="Hero Section"
      className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 max-w-5xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 text-xs font-mono text-text-muted mb-5"
          >
            <span className="size-2 rounded-full bg-emerald-500" />
            <span>{t.hero.status}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className={cn(
              'text-3xl sm:text-5xl font-bold tracking-tight text-text-primary leading-[1.15] mb-5',
              language === 'bn' && 'leading-[1.3]'
            )}
          >
            {t.hero.headline_pt1}{' '}
            <span className="text-accent">{t.hero.headline_pt2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-base sm:text-lg text-text-secondary max-w-xl leading-relaxed mb-8"
          >
            {t.hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="flex flex-wrap items-center gap-3 mb-12"
          >
            <Link href="#contact" className="btn-primary">
              <span>{t.hero.cta_discuss}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="#projects" className="btn-secondary">
              <span>{t.hero.cta_portfolio}</span>
            </Link>
            <a
              href="/omar-faruk-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FileText className="w-4 h-4 text-text-muted" />
              <span>{t.hero.cta_cv}</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="w-full pt-6 border-t border-border grid grid-cols-3 gap-4 sm:gap-8"
          >
            <HeroStat value={t.hero.metric_projects} label={t.hero.metric_projects_label} />
            <HeroStat value={t.hero.metric_experience} label={t.hero.metric_experience_label} />
            <HeroStat value={t.hero.metric_clients} label={t.hero.metric_clients_label} />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[260px] sm:max-w-[310px] lg:max-w-[340px] aspect-[4/5] rounded-xl overflow-hidden border border-border bg-surface-subtle">
            <Image
              src={photo}
              alt="Omar Faruk"
              priority
              placeholder="blur"
              sizes="(max-width: 640px) 260px, (max-width: 1024px) 310px, 340px"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const HeroStat = memo(function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-lg sm:text-xl font-semibold tracking-tight text-text-primary leading-snug">
        {value}
      </span>
      <span className="text-xs text-text-muted mt-0.5">{label}</span>
    </div>
  );
});
