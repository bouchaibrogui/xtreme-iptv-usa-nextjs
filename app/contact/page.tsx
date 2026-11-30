import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contact — WhatsApp support',
  description:
    'Contact Xtreme IPTV USA on WhatsApp: +212 604 034 330 or info@xtreme-iptv-usa.com. Free fast installation help, trials and support in English.',
  alternates: { canonical: 'https://xtreme-iptv-usa.com/contact', languages: { en: 'https://xtreme-iptv-usa.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactRedirect />
    </>
  );
}
