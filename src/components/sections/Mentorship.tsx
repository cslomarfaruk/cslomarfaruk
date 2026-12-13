'use client';

import { motion } from 'motion/react';
import { GraduationCap, Code2, Rocket, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '@/lib/i18n';

export default function StudentHub() {
  const { t, language } = useLanguage();

  const benefits = [
    {
      title: t.mentorship.b1_title,
      desc: t.mentorship.b1_desc,
      icon: Code2,
    },
    {
      title: t.mentorship.b2_title,
      desc: t.mentorship.b2_desc,
      icon: GraduationCap,
    },
    {
      title: t.mentorship.b3_title,
      desc: t.mentorship.b3_desc,
      icon: Rocket,
    },
  ];

  return (
    <section
      id="students"
      className="px-4 sm:px-6 py-16 sm:py-24 max-w-5xl mx-auto border-t border-border relative scroll-mt-20"
    >
      <div className="max-w-2xl mb-12">
        <span className="eyebrow-label mb-3">{t.mentorship.tagline}</span>
        <h2
          className={cn(
            'text-2xl sm:text-4xl font-bold tracking-tight text-text-primary mb-3',
            language === 'bn' ? 'leading-snug' : 'leading-tight'
          )}
        >
          {t.mentorship.headline}
        </h2>
        <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
          {t.mentorship.subheadline}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {benefits.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.35 }}
              className="editorial-card p-6"
            >
              <Icon className="w-5 h-5 text-accent mb-4" />
              <h3 className="text-base font-semibold text-text-primary tracking-tight mb-2">
                {item.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </div>

      <div className="rounded-xl border border-border bg-surface p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-accent block mb-1">
            {language === 'bn' ? 'স্টুডেন্ট স্পেশাল' : 'Student Pricing'}
          </span>
          <p className="text-sm text-text-secondary">{t.mentorship.note}</p>
        </div>

        <a href="#contact" className="btn-primary self-start sm:self-auto shrink-0">
          <span>{t.mentorship.cta_text}</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
