'use client';
import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useI18n } from '@/components/providers/I18nProvider';
import { submitContact } from '@/lib/api';

export function ContactForm() {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');

  const update = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    await submitContact(form);
    setStatus('done');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  if (status === 'done') {
    return (
      <div className="rounded-2xl border border-line bg-white p-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-gold" />
        <p className="mt-4 font-display text-xl text-ink">{t('contact.success')}</p>
      </div>
    );
  }

  const field =
    'h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink placeholder:text-muted/60 focus:border-gold';

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input className={field} required placeholder={t('contact.name')} value={form.name} onChange={update('name')} />
        <input className={field} required type="email" placeholder={t('contact.email')} value={form.email} onChange={update('email')} />
      </div>
      <input className={field} required placeholder={t('contact.subject')} value={form.subject} onChange={update('subject')} />
      <textarea
        className="min-h-40 w-full rounded-xl border border-line bg-white p-4 text-sm text-ink placeholder:text-muted/60 focus:border-gold"
        required
        placeholder={t('contact.message')}
        value={form.message}
        onChange={update('message')}
      />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-gold hover:text-ink disabled:opacity-60"
      >
        {status === 'sending' ? t('contact.sending') : t('contact.send')}
      </button>
    </form>
  );
}
