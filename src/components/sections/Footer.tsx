'use client';

import Link from 'next/link';
import { ArrowUpRight, ArrowUp, Github, Linkedin, Facebook, MessageCircle, FileText } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export default function Footer() {
  const { language } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border bg-surface-subtle/40 text-text-primary">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          <div className="md:col-span-5 flex flex-col items-start">
            <Link href="/" className="font-semibold tracking-tight text-base text-text-primary mb-3">
              Omar Faruk <span className="text-text-muted font-normal">/ dev.csl</span>
            </Link>

            <p className="text-text-secondary text-sm leading-relaxed max-w-sm mb-5">
              {language === 'bn'
                ? 'ওয়েব অ্যাপ, ব্লকচেইন সিস্টেম এবং ক্লাউড ডিপ্লয়মেন্ট নিয়ে কাজ করি। সিলেট ইঞ্জিনিয়ারিং কলেজের CSE গ্র্যাজুয়েট।'
                : 'Full-stack developer & CSE graduate from Sylhet Engineering College. Building fast web apps, AI tools, and reliable backend systems.'}
            </p>

            <div className="flex items-center gap-2">
              <a
                href="https://github.com/cslomarfaruk/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="size-8 rounded-md border border-border bg-surface hover:border-border-hover hover:text-text-primary flex items-center justify-center text-text-muted transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/csl-omarfaruk/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="size-8 rounded-md border border-border bg-surface hover:border-border-hover hover:text-text-primary flex items-center justify-center text-text-muted transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/cslomarfaruk1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="size-8 rounded-md border border-border bg-surface hover:border-border-hover hover:text-text-primary flex items-center justify-center text-text-muted transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/8801839467728"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="size-8 rounded-md border border-border bg-surface hover:border-border-hover hover:text-text-primary flex items-center justify-center text-text-muted transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <span className="text-xs font-mono uppercase tracking-wider text-text-muted block mb-3">
              {language === 'bn' ? 'মেনু' : 'Links'}
            </span>
            <ul className="flex flex-col gap-2 text-sm text-text-secondary">
              <li>
                <Link href="#services" className="hover:text-text-primary transition-colors">
                  {language === 'bn' ? 'কাজের ক্ষেত্র' : 'Services'}
                </Link>
              </li>
              <li>
                <Link href="#students" className="hover:text-text-primary transition-colors">
                  {language === 'bn' ? 'শিক্ষার্থী সহায়তা' : 'For Students'}
                </Link>
              </li>
              <li>
                <Link href="#projects" className="hover:text-text-primary transition-colors">
                  {language === 'bn' ? 'প্রজেক্টসমূহ' : 'Projects'}
                </Link>
              </li>
              <li>
                <Link href="#education" className="hover:text-text-primary transition-colors">
                  {language === 'bn' ? 'শিক্ষা ও গবেষণা' : 'Education'}
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-text-primary transition-colors">
                  {language === 'bn' ? 'যোগাযোগ' : 'Contact'}
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href="/omar-faruk-cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline inline-flex items-center gap-1.5 font-medium"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'সিভি (PDF)' : 'Resume / CV'}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <span className="text-xs font-mono uppercase tracking-wider text-text-muted block mb-3">
              {language === 'bn' ? 'সরাসরি যোগাযোগ' : 'Contact'}
            </span>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href="https://wa.me/8801839467728"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-text-primary hover:text-accent transition-colors inline-flex items-center gap-1"
              >
                <span>+880 1839-467728</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-text-muted" />
              </a>
              <a
                href="mailto:cslomarfaruk@gmail.com"
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                cslomarfaruk@gmail.com
              </a>
              <span className="text-xs text-text-muted">
                Sylhet / Dhaka, Bangladesh (UTC+6)
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>&copy; {currentYear} Omar Faruk &middot; devcsl.tech</p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-border bg-surface hover:border-border-hover text-text-secondary hover:text-text-primary transition-colors text-xs"
            aria-label="Back to top"
          >
            <span>{language === 'bn' ? 'উপরে যান' : 'Back to top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
