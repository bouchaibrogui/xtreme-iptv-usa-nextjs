import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY, waLink } from '@/lib/site';
import CtaPair, { BoltMark } from '@/components/CtaPair';

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-slate-300">
      {/* Footer CTA band — stacked Buy on top, Free Trial underneath. */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-4 py-12 text-center">
          <BoltMark className="mx-auto h-10 w-10 text-electric-light" />
          <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-white">Try before you pay</h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-300">
            Test every channel, every movie and every game free for 24 hours — no card details needed. Pay only when you are 100% convinced.
          </p>
          <CtaPair dark buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="mx-auto mt-6 max-w-sm" />
          <p className="mt-4 text-xs text-slate-400">✓ No card details needed</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block rounded-xl bg-white px-3 py-2">
            <Image src="/logo-xtreme-usa.svg" alt="Xtreme IPTV USA logo" width={190} height={43} className="h-10 w-auto" loading="lazy" />
          </span>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Premium IPTV subscription with 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — NFL, NBA, UFC PPV and Champions League included.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">About Xtreme IPTV USA</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Support</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href={TRIAL_LINK} className="font-bold text-electric-light hover:text-white">Start your free 24-hour trial</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white">Terms of service</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contact us</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href={waLink('hello xtreme-iptv-usa.com, I need help.')} className="hover:text-white">WhatsApp — free trial &amp; support</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-400">
        © 2026 Xtreme IPTV USA. All rights reserved. Xtreme IPTV USA is an independent review and guide website and is not affiliated with Xtreme HD IPTV, its owners, or any channel owner. All trademarks belong to their respective owners.
      </div>
    </footer>
  );
}
