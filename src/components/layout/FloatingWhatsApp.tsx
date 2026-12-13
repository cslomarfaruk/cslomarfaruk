'use client';

import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export default function FloatingWhatsApp() {
  const { language } = useLanguage();

  return (
    <a
      href="https://wa.me/8801839467728"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 focus:outline-none"
      aria-label="Chat with Omar Faruk on WhatsApp"
    >
      <div className="flex items-center gap-2 bg-surface hover:bg-surface-subtle text-text-primary px-3.5 py-2.5 rounded-full shadow-soft-md border border-border hover:border-border-hover transition-colors">
        <MessageCircle className="w-4 h-4 text-[#25D366]" />
        <span className="hidden sm:inline text-xs font-medium">
          {language === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}
        </span>
      </div>
    </a>
  );
}
