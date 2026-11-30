import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

export function BoltMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />
    </svg>
  );
}

/**
 * Stacked Buy + Free Trial CTA pair — Buy ALWAYS on top, Trial directly
 * underneath. Used by every CTA group on the site (hero, pricing, footer,
 * article CTAs, install/reseller pages). The sticky banner stays trial-only.
 */
export default function CtaPair({
  buyLabel = 'BUY NOW',
  trialLabel = 'START YOUR 24-HOUR FREE TRIAL',
  dark = false,
  className = '',
}: {
  buyLabel?: string;
  trialLabel?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <a href={BUY_LINK} className="btn-buy flex items-center justify-center gap-2 px-6 py-3 text-center text-sm font-bold">
        <BoltMark />
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-center text-sm font-bold transition ${
          dark
            ? 'border-2 border-white/50 text-white hover:border-white hover:bg-white/10'
            : 'border-2 border-navy/25 bg-white text-navy hover:border-navy'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
