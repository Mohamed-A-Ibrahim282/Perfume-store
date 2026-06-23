import { cn } from '@/lib/utils';

/**
 * Styled placeholder for a fragrance bottle. Used while real product
 * photography is not available. Drop real images into /public/products
 * and render <Image> instead when ready.
 */
export function BottleVisual({
  accent,
  label,
  className,
}: {
  accent: string;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'group/bottle relative flex items-center justify-center overflow-hidden bg-sand',
        className,
      )}
      style={{
        backgroundImage: `radial-gradient(120% 90% at 50% 0%, ${accent}26 0%, ${accent}0D 45%, transparent 75%)`,
      }}
    >
      {/* soft floor shadow */}
      <div
        className="pointer-events-none absolute inset-x-8 bottom-3 h-6 rounded-[50%] opacity-30 blur-xl"
        style={{ background: accent }}
      />
      <svg
        viewBox="0 0 80 120"
        className="relative h-3/5 w-auto drop-shadow-[0_10px_18px_rgba(23,19,14,0.18)] transition-transform duration-500 group-hover/bottle:scale-[1.06]"
        fill="none"
        aria-hidden="true"
      >
        {/* cap */}
        <rect x="31" y="3" width="18" height="13" rx="2.5" fill={accent} />
        <rect x="35" y="15" width="10" height="9" fill={accent} opacity="0.5" />
        {/* body */}
        <path
          d="M22 40c0-8 6-15 18-15s18 7 18 15v58c0 9-5 16-18 16S22 107 22 98V40Z"
          fill={`${accent}1F`}
          stroke={accent}
          strokeWidth="1.5"
        />
        {/* liquid */}
        <path d="M24 64h32v34c0 8-5 14-16 14s-16-6-16-14V64Z" fill={accent} opacity="0.45" />
        {/* label */}
        <rect x="30" y="60" width="20" height="26" rx="2" fill="#FFFFFF" opacity="0.75" />
        <rect x="34" y="68" width="12" height="1.5" rx="0.75" fill={accent} opacity="0.6" />
        <rect x="36" y="73" width="8" height="1.2" rx="0.6" fill={accent} opacity="0.45" />
        {/* glass highlight */}
        <path
          d="M28 42c0-6 3-11 8-12"
          stroke="#FFFFFF"
          strokeOpacity="0.7"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      {label ? (
        <span className="absolute bottom-3 start-4 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-ink/45">
          {label}
        </span>
      ) : null}
    </div>
  );
}
