import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import InteriorCompanyShowcase from '@/components/services/InteriorCompanyShowcase';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Home, Flat & Duplex Interior Design Cost & Packages in Bhubaneswar',
  description:
    '2026 turnkey home, 2/3 BHK flat, villa, and duplex interior design packages in Bhubaneswar. Compare CNC factory millwork vs carpenters, inspect rooms, and book a free quote.',
  path: '/services/interior-design-bhubaneswar',
  keywords: [
    'home interior design in bhubaneswar',
    '2 bhk interior design cost in bhubaneswar',
    '3 bhk flat interior cost bhubaneswar',
    'duplex interior design bhubaneswar',
    'turnkey interior packages bhubaneswar',
    'villa interior designer bhubaneswar',
    'Clay and Bricks',
  ],
  ogTitle: 'Home, Flat & Duplex Interior Design Packages — Bhubaneswar | Clay and Bricks',
  ogDescription:
    'Transparent 2026 turnkey interior design rates and packages for 2/3 BHK flats, duplexes, and villas in Bhubaneswar.',
  ogImages: [
    {
      url: '/hero-luxury-interior.jpg',
      width: 1200,
      height: 630,
      alt: 'Turnkey Home & Duplex Interior Design in Bhubaneswar — Clay and Bricks',
    },
  ],
});

const pageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://clayandbricks.com/services/interior-design-bhubaneswar/#service',
      name: 'Turnkey Home, Flat & Duplex Interior Design in Bhubaneswar',
      serviceType: 'Residential & Duplex Interior Design',
      provider: { '@id': 'https://clayandbricks.com/#localbusiness' },
      areaServed: { '@type': 'City', name: 'Bhubaneswar' },
      description:
        'Full-scope residential, flat, villa, and duplex interior design in Bhubaneswar featuring 4K 3D digital twins, German CNC factory millwork, double-height treatments, and a 10-year warranty.',
      url: 'https://clayandbricks.com/services/interior-design-bhubaneswar',
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'INR',
        lowPrice: '1800',
        highPrice: '4500',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'INR',
          unitText: 'per sq ft',
        },
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is included in your turnkey home and duplex interior packages in Bhubaneswar?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Every turnkey package covers laser measurement, Vastu-aligned 2D layouts, 4K 3D renders, fixed itemized BOQs, factory CNC modular kitchens and wardrobes (IS 710 BWP ply), false ceilings, electrical/lighting design, custom staircase or double-height treatments for duplexes, and white-glove installation.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you design double-height living rooms and staircases for duplex homes in Bhubaneswar?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We design both floors of duplex and villa homes simultaneously—including double-height living room wall cladding, statement chandelier engineering, floating steel/timber/glass staircases, and Vastu-compliant upper-level bedroom suites.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is Clay and Bricks different from aggregator brands or local Bhubaneswar carpenters?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Unlike aggregators that subcontract execution or local carpenters who saw boards manually on your apartment floor, our in-house team designs in 3D, manufactures cabinetry in our facility on German CNC machines to ±1mm accuracy using IS 710 marine plywood, and backs execution with a written 10-year warranty.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you customize interior packages for 2 BHK or 3 BHK flats in Patia, Saheed Nagar, or Jayadev Vihar?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Every quote is tailored to your flat floor plan and lifestyle—whether you need modular kitchen and wardrobes only or a full turnkey flat transformation with marble, pooja mandir, and concealed lighting.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I visit an active project site or your Jharpada studio before signing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. You can visit our studio at Lane 1, Mahadev Nagar, Jharpada, Bhubaneswar to inspect plywood grades, Blum hardware, marble samples, and PVD brass finishes, or request a guided walkthrough of an active site in Bhubaneswar.',
          },
        },
      ],
    },
  ],
};

export default function InteriorDesignBhubaneswarPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema).replace(/</g, '\\u003c') }}
      />

      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Home & Duplex Interiors', url: '/services/interior-design-bhubaneswar' },
        ]}
      />

      <InteriorCompanyShowcase />
    </>
  );
}
