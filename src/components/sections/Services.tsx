'use client';

import { motion } from 'motion/react';
import { Globe2, GraduationCap, LayoutDashboard, Cpu, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '@/lib/i18n';

export default function Services() {
  const { t, language } = useLanguage();

  const SERVICES = [
    {
      title: t.services.s1_title,
      description: t.services.s1_desc,
      icon: Globe2,
    },
    {
      title: t.services.s2_title,
      description: t.services.s2_desc,
      icon: GraduationCap,
    },
    {
      title: t.services.s3_title,
      description: t.services.s3_desc,
      icon: LayoutDashboard,
    },
    {
      title: t.services.s4_title,
      description: t.services.s4_desc,
      icon: Cpu,
    },
  ];

  return (
    <section
      id="services"
      className="px-4 sm:px-6 py-16 sm:py-24 max-w-5xl mx-auto border-t border-border relative scroll-mt-20"
    >
      <span id="skills" className="absolute -top-24 left-0" />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <span className="eyebrow-label mb-3">{t.services.tagline}</span>
          <h2
            className={cn(
              'text-2xl sm:text-4xl font-bold tracking-tight text-text-primary mb-3',
              language === 'bn' ? 'leading-snug' : 'leading-tight'
            )}
          >
            {t.services.headline}
          </h2>
          <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
            {t.services.subheadline}
          </p>
        </div>

        <a
          href="#contact"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-text-primary hover:text-accent transition-colors shrink-0"
        >
          <span>{language === 'bn' ? 'প্রজেক্ট নিয়ে কথা বলুন' : 'Discuss a project'}</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {SERVICES.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.35 }}
              className="editorial-card p-6"
            >
              <Icon className="w-5 h-5 text-accent mb-4" />
              <h3 className="text-lg font-semibold text-text-primary tracking-tight mb-2">
                {service.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
