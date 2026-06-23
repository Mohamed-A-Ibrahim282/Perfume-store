import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function SectionHeading({
  eyebrow,
  title,
  actionHref,
  actionLabel,
}: {
  eyebrow: string;
  title: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="mb-9 flex items-end justify-between gap-6">
      <div>
        <p className="eyebrow gold-rule mb-4">{eyebrow}</p>
        <h2 className="font-display text-[1.9rem] leading-tight text-ink sm:text-4xl">
          {title}
        </h2>
      </div>
      {actionHref && actionLabel ? (
        <Link href={actionHref} className="link-underline hidden shrink-0 sm:inline-flex">
          {actionLabel}
          <ArrowRight className="rtl-flip h-4 w-4" />
        </Link>
      ) : null}
    </div>
  );
}
