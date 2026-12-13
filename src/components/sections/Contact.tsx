'use client';

import React, { useState, useCallback } from 'react';
import { Send, CheckCircle2, Loader2, MessageSquare, Mail, Phone, ArrowRight, ChevronDown } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '@/lib/i18n';
import Turnstile from '../Turnstile';

export default function Contact() {
  const { t, language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const [turnstileError, setTurnstileError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleVerify = useCallback((token: string) => {
    setTurnstileToken(token);
    setTurnstileError(null);
  }, []);

  const handleExpire = useCallback(() => {
    setTurnstileToken('');
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessType: 'Business',
    budget: '$500 - $2,000',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!turnstileToken) {
      setTurnstileError(
        language === 'bn'
          ? 'অনুগ্রহ করে সিকিউরিটি ভেরিফিকেশন সম্পন্ন করুন।'
          : 'Please complete the security check to proceed.'
      );
      return;
    }

    setTurnstileError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          turnstileToken,
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
        setTurnstileToken('');
      } else {
        const data = await response.json().catch(() => ({}));
        setSubmitError(
          data.error ||
            (language === 'bn'
              ? 'বার্তা পাঠানো যায়নি। অনুগ্রহ করে হোয়াটসঅ্যাপে যোগাযোগ করুন।'
              : 'Unable to send message. Please reach out via WhatsApp or email.')
        );
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitError(
        language === 'bn'
          ? 'নেটওয়ার্ক ত্রুটি। অনুগ্রহ করে হোয়াটসঅ্যাপে যোগাযোগ করুন।'
          : 'Network error. Please try reaching out directly via WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      className="px-4 sm:px-6 py-16 sm:py-24 max-w-5xl mx-auto border-t border-border relative scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 flex flex-col">
          <span className="eyebrow-label mb-3">{t.contact.tagline}</span>

          <h2
            className={cn(
              'text-2xl sm:text-4xl font-bold tracking-tight text-text-primary mb-3',
              language === 'bn' ? 'leading-snug' : 'leading-tight'
            )}
          >
            {t.contact.headline}
          </h2>

          <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-8">
            {t.contact.subheadline}
          </p>

          <div className="editorial-card p-5 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare className="w-5 h-5 text-[#25D366] shrink-0" />
              <div>
                <h4 className="text-sm font-semibold text-text-primary">
                  {language === 'bn' ? 'দ্রুত যোগাযোগ' : 'Fastest Response'}
                </h4>
                <p className="text-xs text-text-muted">
                  {language === 'bn' ? 'হোয়াটসঅ্যাপে সরাসরি চ্যাট করুন' : 'Message me directly on WhatsApp'}
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/8801839467728"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full py-2 text-xs sm:text-sm"
            >
              <span>{t.contact.whatsapp_btn}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-col gap-3 text-sm text-text-secondary">
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-text-muted shrink-0" />
              <a href="mailto:cslomarfaruk@gmail.com" className="hover:text-text-primary transition-colors">
                cslomarfaruk@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-text-muted shrink-0" />
              <a href="tel:+8801839467728" className="hover:text-text-primary transition-colors">
                +880 1839-467728
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 w-full">
          {!isSuccess ? (
            <div className="editorial-card p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-text-secondary block">
                      {t.contact.form_name}
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t.contact.form_name_ph}
                      className="w-full rounded-md border border-border bg-surface-subtle px-3.5 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-text-primary transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-text-secondary block">
                      {t.contact.form_email}
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t.contact.form_email_ph}
                      className="w-full rounded-md border border-border bg-surface-subtle px-3.5 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-text-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-text-secondary block">
                      {t.contact.form_type}
                    </label>
                    <div className="relative">
                      <select
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                        className="w-full rounded-md border border-border bg-surface-subtle px-3.5 py-2 text-sm text-text-primary focus:outline-none focus:border-text-primary transition-colors appearance-none cursor-pointer pr-9"
                      >
                        <option value="Business">{language === 'bn' ? 'ব্যবসা / ফাউন্ডার' : 'Business / Founder'}</option>
                        <option value="Student">{language === 'bn' ? 'শিক্ষার্থী (একাডেমিক / থিসিস)' : 'Student (Academic / Thesis)'}</option>
                        <option value="Startup">{language === 'bn' ? 'স্টার্টআপ টিম' : 'Startup Team'}</option>
                        <option value="Agency">{language === 'bn' ? 'এজেন্সি / পার্টনার' : 'Agency / Partner'}</option>
                        <option value="Others">{language === 'bn' ? 'অন্যান্য' : 'Other'}</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-text-secondary block">
                      {t.contact.form_budget}
                    </label>
                    <div className="relative">
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full rounded-md border border-border bg-surface-subtle px-3.5 py-2 text-sm text-text-primary focus:outline-none focus:border-text-primary transition-colors appearance-none cursor-pointer pr-9"
                      >
                        <option value="Student">{language === 'bn' ? 'স্টুডেন্ট ডিসকাউন্ট' : 'Student Discount Tier'}</option>
                        <option value="$500 - $2,000">$500 - $2,000</option>
                        <option value="$2,000 - $5,000">$2,000 - $5,000</option>
                        <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                        <option value="$10,000+">$10,000+</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary block">
                    {t.contact.form_brief}
                  </label>
                  <textarea
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder={t.contact.form_brief_ph}
                    className="w-full rounded-md border border-border bg-surface-subtle px-3.5 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-text-primary transition-colors resize-none"
                  />
                </div>

                <div className="pt-1">
                  <Turnstile onVerify={handleVerify} onExpire={handleExpire} />
                  {turnstileError && (
                    <p className="text-xs text-red-500 font-medium mt-1.5">{turnstileError}</p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-md border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-2.5 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{language === 'bn' ? 'পাঠানো হচ্ছে...' : 'Sending...'}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span>{t.contact.form_submit}</span>
                      <Send className="w-4 h-4" />
                    </div>
                  )}
                </button>
              </form>
            </div>
          ) : (
            <div className="editorial-card p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-[360px]">
              <CheckCircle2 className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                {language === 'bn' ? 'মেসেজ পাঠানো হয়েছে!' : 'Message Received'}
              </h3>
              <p className="text-text-secondary text-sm max-w-sm mb-6 leading-relaxed">
                {language === 'bn'
                  ? 'ধন্যবাদ! আপনার মেসেজ পেয়েছি। দ্রুত উত্তরের জন্য চাইলে সরাসরি হোয়াটসঅ্যাপেও নক দিতে পারেন।'
                  : 'Thanks for reaching out. I will review your message and reply within 24 hours.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSuccess(false);
                  setFormData({
                    name: '',
                    email: '',
                    businessType: 'Business',
                    budget: '$500 - $2,000',
                    message: '',
                  });
                }}
                className="btn-secondary text-xs"
              >
                {language === 'bn' ? 'আরেকটি বার্তা পাঠান' : 'Send Another Message'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
