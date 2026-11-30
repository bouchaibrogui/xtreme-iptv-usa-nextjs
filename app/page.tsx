import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair, { BoltMark } from '@/components/CtaPair';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Xtreme IPTV USA | 57,000+ Channels in 4K',
  },
  description:
    'Premium IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://xtreme-iptv-usa.com/', languages: { en: 'https://xtreme-iptv-usa.com/' } },
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Xtreme IPTV USA Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://xtreme-iptv-usa.com/hero-xtreme-usa.jpg',
  brand: { '@type': 'Brand', name: 'Xtreme IPTV USA' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Xtreme IPTV USA',
  url: 'https://xtreme-iptv-usa.com/',
  logo: 'https://xtreme-iptv-usa.com/logo-xtreme-usa.svg',
  description: 'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@xtreme-iptv-usa.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@xtreme-iptv-usa.com',
    availableLanguage: ['English'],
  },
};

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

const CHANNEL_GROUPS: { title: string; channels: string[] }[] = [
  { title: 'Sports', channels: ['ESPN', 'ESPN2', 'NFL Network', 'NBA TV', 'NBC Sports', 'CBS Sports', 'FOX Sports 1', 'beIN Sports', 'DAZN'] },
  { title: 'Premium movies & series', channels: ['HBO', 'Showtime', 'Starz', 'Cinemax', 'Paramount+'] },
  { title: 'Broadcast networks', channels: ['ABC', 'NBC', 'CBS', 'FOX'] },
  { title: 'Entertainment', channels: ['TNT', 'TBS', 'AMC', 'FX'] },
];

const WHY_US = [
  ['01', 'Premium sports & PPV', 'NFL Sunday Ticket games, NBA, UFC and boxing pay-per-views, Champions League and every major league — included in Premium, no extra pay-per-view fees.'],
  ['02', 'True 4K & 8K', 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.'],
  ['03', 'WhatsApp support', 'Message us on WhatsApp — in English — for help with activation and free installation guidance.'],
];

const TRUST_ITEMS = [
  ['No card details needed', 'Start the free trial with no payment information.'],
  ['Free 24-hour trial', 'Test every channel, movie and game before you pay — no card details needed.'],
  ['WhatsApp support', 'Message us on WhatsApp for help with activation and installation.'],
  ['Cancel anytime', 'No lock-in. Your plan ends when you say so.'],
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — centred navy hero with bolt mark, game-night strip and banner image */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <Particles />
        <div className="relative mx-auto max-w-4xl px-4 pb-10 pt-16 text-center sm:pt-20">
          <Image src="/favicon-mark.svg" alt="" width={56} height={56} className="mx-auto h-14 w-14" aria-hidden="true" />
          <p className="mt-5 text-xs font-black uppercase tracking-[0.3em] text-electric-light sm:text-sm">More than 185,000+ streams</p>
          <h1 className="mt-4 font-display text-5xl font-black uppercase leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            America&apos;s premium <span className="grad-text">IPTV service</span>
            <span className="mt-2 block text-[0.5em] font-extrabold normal-case tracking-normal text-white/85">— Xtreme IPTV USA in 4K &amp; 8K</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try before you pay: test everything free for 24 hours, no card details needed. Worried about paying before you see the quality? You do not have to — test the real service, see the channels and the picture with your own eyes, and pay only when you are 100% convinced. No risk, no card, no pressure.
          </p>
          <CtaPair dark buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mx-auto mt-8 max-w-sm" />
          <p className="mt-4 text-sm text-slate-400">✓ No card details needed &nbsp;•&nbsp; ✓ Cancel anytime</p>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-12">
          <p className="mb-3 text-center text-xs font-black uppercase tracking-[0.25em] text-electric-light">Tonight on TV</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TONIGHT.map((t) => (
              <div key={t.ch + t.time} className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
                <p className="font-display text-lg font-black text-electric-light">{t.time}</p>
                <p className="mt-0.5 text-sm font-bold text-white">{t.ch}</p>
                <p className="text-sm text-slate-400">{t.show}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-slate-400">FOX, CBS, NBC, HBO and 57,000+ more channels — all in the same subscription.</p>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-16">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/hero-xtreme-usa.jpg"
              alt="Xtreme IPTV USA — 4K sports and movies at home"
              width={1600}
              height={900}
              className="kenburns h-64 w-full object-cover sm:h-80 lg:h-96"
              priority
            />
          </div>
        </div>
      </section>

      {/* STATS — bare counters, no cards */}
      <section className="border-b border-slate-200 bg-white" aria-label="Service statistics">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 lg:grid-cols-4">
          <Counter bare value={57000} suffix="+" label="Live channels" />
          <Counter bare value={185000} suffix="+" label="Movies &amp; series" />
          <Counter bare value={49000} suffix="+" label="Series in the library" />
          <Counter bare value={24} suffix="h" label="Free trial — no card needed" />
        </div>
      </section>

      {/* PRICING — right after the stats */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Our IPTV plans</p>
          <h2 className="mt-2 text-center font-display text-4xl font-black uppercase tracking-tight text-navy-deep">Choose your <span className="grad-text">plan</span></h2>
          <p className="mt-2 text-center text-slate-500">Pick a plan — every Subscribe button opens WhatsApp for instant activation.</p>
          <div className="mt-10"><PricingSection /></div>
        </div>
      </section>

      {/* CHANNELS — grouped by category, no marquee */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="Channels">
        <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">What you can watch</p>
        <h2 className="mt-2 text-center font-display text-4xl font-black uppercase tracking-tight text-navy-deep">Every channel that matters</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Local US networks, premium movie channels, every major sport and international channels — all in one subscription.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CHANNEL_GROUPS.map((g) => (
            <div key={g.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-display text-lg font-black uppercase tracking-wide text-navy-deep">
                <BoltMark className="h-5 w-5 text-electric" />{g.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.channels.filter((c) => CHANNELS.includes(c)).map((c) => (
                  <li key={c} className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-bold text-navy-deep">{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US — numbered alternating rows */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="text-center font-display text-4xl font-black uppercase tracking-tight text-navy-deep">Why Xtreme IPTV USA</h2>
          <div className="mt-10">
            {WHY_US.map(([n, t, d], i) => (
              <div key={t} className={`flex gap-5 border-t border-slate-200 py-8 first:border-t-0 first:pt-0 last:pb-0 ${i % 2 === 1 ? 'sm:flex-row-reverse sm:text-right' : ''}`}>
                <p className="font-display text-5xl font-black grad-text">{n}</p>
                <div>
                  <h3 className="font-display text-xl font-black uppercase tracking-tight text-navy-deep">{t}</h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-slate-500">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST — navy band with stacked CTA */}
      <section className="bg-navy-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-electric-light">Try before you pay</p>
          <h2 className="mx-auto mt-2 max-w-3xl font-display text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl">Try it free. Pay nothing. Test free for 24 hours and get 100% convinced — only then subscribe.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">Get a completely free 24-hour trial — every channel, every movie, every game. No card details needed.</p>
          <div className="mx-auto mt-10 grid max-w-5xl gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_ITEMS.map(([t, d]) => (
              <div key={t} className="border-l-2 border-electric-light/60 pl-4">
                <h3 className="font-display text-base font-black uppercase tracking-wide text-white">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{d}</p>
              </div>
            ))}
          </div>
          <CtaPair dark buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" className="mx-auto mt-10 max-w-sm" />
        </div>
      </section>

      {/* FAQ — two-column grid */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center font-display text-4xl font-black uppercase tracking-tight text-navy-deep">Frequently asked questions</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* LATEST GUIDES — horizontal rows */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-4xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Premium IPTV guides</p>
          <h2 className="mt-2 text-center font-display text-4xl font-black uppercase tracking-tight text-navy-deep">Latest premium guides</h2>
          <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.</p>
          <div className="mt-10 space-y-4">
            {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
          <p className="mt-8 text-center"><Link href="/blog" className="font-display font-black uppercase tracking-wide text-brand-dark">See all guides →</Link></p>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center">
        <BoltMark className="mx-auto h-9 w-9 text-electric" />
        <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-navy-deep">Ready to watch tonight?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-500">Buy now and get activated in minutes — or test everything free for 24 hours first. No card details needed for the trial.</p>
        <CtaPair buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mx-auto mt-6 max-w-sm" />
      </section>
    </>
  );
}
