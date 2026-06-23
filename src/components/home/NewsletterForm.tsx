'use client';
import { useState, type FormEvent } from 'react';
import { useI18n } from '@/components/providers/I18nProvider';

export function NewsletterForm() {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // TODO(backend): POST the email to your /newsletter endpoint
    setDone(true);
    setEmail('');
  };

  if (done) {
    return <p className="text-sm font-medium text-gold">{t('home.newsletterSuccess')}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t('home.newsletterPlaceholder')}
        className="h-12 flex-1 rounded-full border border-ivory/25 bg-transparent px-5 text-sm text-ivory placeholder:text-ivory/45 focus:border-gold"
      />
      <button
        type="submit"
        className="h-12 rounded-full bg-gold px-7 text-sm font-medium text-ink transition-colors hover:bg-goldDark"
      >
        {t('home.newsletterCta')}
      </button>
    </form>
  );
}
