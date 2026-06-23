import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { Container } from '@/components/ui/Container';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = { title: 'Contact' };

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'ar';
  const dict = await getDictionary(locale);
  const c = dict.contact;

  const info = [
    { Icon: MapPin, label: c.addressLabel, value: c.address },
    { Icon: Phone, label: c.phoneLabel, value: c.phone, dir: 'ltr' as const },
    { Icon: Mail, label: c.emailLabel, value: c.emailValue, dir: 'ltr' as const },
    { Icon: Clock, label: c.hoursLabel, value: c.hours },
  ];

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-sand to-ivory">
        <Container className="py-12 sm:py-16">
          <p className="eyebrow">{c.eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">{c.title}</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{c.intro}</p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-[1fr_340px]">
          <ContactForm />

          <aside>
            <h2 className="font-display text-xl text-ink">{c.infoTitle}</h2>
            <ul className="mt-6 space-y-5">
              {info.map(({ Icon, label, value, dir }) => (
                <li key={label} className="flex items-start gap-3">
                  <span className="mt-0.5 rounded-full border border-line p-2 text-gold">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
                    <p className="mt-0.5 text-sm text-ink" dir={dir}>
                      {value}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>
    </>
  );
}
