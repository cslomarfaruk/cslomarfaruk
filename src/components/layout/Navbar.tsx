'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { ThemeToggle } from '../ThemeToggle';
import { useLanguage } from '@/lib/i18n';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();

  const isProjectDetailPage = pathname.startsWith('/projects/') && pathname.split('/').length > 2;

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navItems = [
    { label: language === 'bn' ? 'কাজ' : 'Services', href: '#services', id: 'services' },
    { label: language === 'bn' ? 'শিক্ষার্থী' : 'Students', href: '#students', id: 'students' },
    { label: language === 'bn' ? 'প্রজেক্ট' : 'Projects', href: '#projects', id: 'projects' },
    { label: language === 'bn' ? 'শিক্ষা' : 'Education', href: '#education', id: 'education' },
    { label: language === 'bn' ? 'যোগাযোগ' : 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    const sectionIds = ['hero', 'services', 'students', 'projects', 'education', 'contact'];

    const detectActiveSection = () => {
      const y = window.scrollY + 140;
      let current = 'hero';
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && y >= section.offsetTop) current = id;
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scroll', detectActiveSection, { passive: true });
    detectActiveSection();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', detectActiveSection);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (isProjectDetailPage) return null;

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-[100] transition-colors duration-200',
        scrolled ? 'glass-nav border-b border-border' : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative size-7 rounded-md overflow-hidden border border-border bg-surface flex items-center justify-center p-0.5">
            <Image
              src="/icon.png"
              alt="Omar Faruk"
              width={24}
              height={24}
              className="object-contain"
              priority
            />
          </div>
          <span className="font-semibold tracking-tight text-sm text-text-primary">
            Omar Faruk
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            const isHomePage = pathname === '/';
            const href = isHomePage ? item.href : `/${item.href}`;

            return (
              <a
                key={item.id}
                href={href}
                className={cn(
                  'text-sm transition-colors duration-150',
                  isActive
                    ? 'text-text-primary font-medium'
                    : 'text-text-muted hover:text-text-primary'
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
            className="px-2.5 py-1.5 rounded-md text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-surface-subtle transition-colors"
            title={language === 'en' ? 'Switch to Bengali' : 'Switch to English'}
            aria-label="Switch Language"
          >
            {language === 'en' ? 'বাংলা' : 'EN'}
          </button>

          <a
            href="/omar-faruk-cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-surface-subtle transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'সিভি' : 'CV'}</span>
          </a>

          <ThemeToggle />

          <a
            href={pathname === '/' ? '#contact' : '/#contact'}
            className="btn-primary text-xs py-1.5 px-3.5 ml-1"
          >
            <span>{language === 'bn' ? 'যোগাযোগ' : "Let's Talk"}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="md:hidden flex items-center gap-1.5">
          <button
            onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
            className="px-2 py-1.5 rounded-md text-xs font-medium border border-border bg-surface text-text-secondary"
            aria-label="Language"
          >
            {language === 'en' ? 'বাং' : 'EN'}
          </button>

          <ThemeToggle />

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="size-9 flex items-center justify-center rounded-md border border-border bg-surface text-text-primary"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-16 bg-black/40 backdrop-blur-xs z-[115] md:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="fixed top-16 inset-x-0 border-b border-border bg-surface p-5 shadow-soft-lg z-[120] md:hidden"
            >
              <div className="flex flex-col gap-1 max-w-5xl mx-auto">
                {navItems.map((item) => {
                  const isHomePage = pathname === '/';
                  const href = isHomePage ? item.href : `/${item.href}`;
                  const isActive = activeSection === item.id;

                  return (
                    <a
                      key={item.id}
                      href={href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'flex items-center justify-between py-2.5 px-3 rounded-md text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-surface-subtle text-text-primary'
                          : 'text-text-secondary hover:text-text-primary hover:bg-surface-subtle'
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-text-muted" />
                    </a>
                  );
                })}

                <div className="pt-3 mt-2 border-t border-border flex flex-col gap-2">
                  <a
                    href="/omar-faruk-cv.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="btn-secondary w-full py-2 text-xs"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'সিভি দেখুন (PDF)' : 'View Resume / CV (PDF)'}</span>
                  </a>

                  <a
                    href={pathname === '/' ? '#contact' : '/#contact'}
                    onClick={() => setIsOpen(false)}
                    className="btn-primary w-full py-2 text-xs"
                  >
                    <span>{language === 'bn' ? 'যোগাযোগ করুন' : 'Get in Touch'}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
