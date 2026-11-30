'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';
import { BoltMark } from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'HOME' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/blog', label: 'BLOG' },
  { href: '/contact', label: 'CONTACT' },
];

function HeaderCtas({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <a href={BUY_LINK} onClick={onNavigate} className="btn-buy flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold sm:text-sm">
        <BoltMark className="h-3.5 w-3.5" />
        BUY NOW
      </a>
      <a
        href={TRIAL_LINK}
        onClick={onNavigate}
        className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-navy/25 bg-white px-4 py-2 text-xs font-bold text-navy hover:border-navy sm:text-sm"
      >
        FREE TRIAL
      </a>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b-2 border-electric/30 bg-white/95 shadow-sm backdrop-blur">
      {/* Sticky banner — trial-only (a banner, not a CTA group). */}
      <a
        href={TRIAL_LINK}
        className="flex items-center justify-center gap-2 bg-navy-deep px-4 py-2 text-center text-xs font-bold tracking-wide text-white sm:text-sm"
      >
        <BoltMark className="h-4 w-4 text-electric-light" />
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold text-electric-light">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center" aria-label="Xtreme IPTV USA home">
          <Image src="/logo-xtreme-usa.svg" alt="Xtreme IPTV USA logo" width={190} height={43} className="h-10 w-auto" priority />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`font-display text-sm font-bold uppercase tracking-wider ${pathname === n.href ? 'text-brand-dark' : 'text-slate-700 hover:text-navy'}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden sm:block">
          <HeaderCtas />
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border-2 border-navy/20 px-3 py-2 font-bold text-navy lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>
      {open && (
        <nav className="border-t-2 border-electric/20 bg-navy-deep px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-display font-bold uppercase tracking-wider text-white">
              {n.label}
            </Link>
          ))}
          <div className="mt-3">
            <HeaderCtas onNavigate={() => setOpen(false)} />
          </div>
        </nav>
      )}
    </header>
  );
}
