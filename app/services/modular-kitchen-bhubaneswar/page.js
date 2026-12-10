import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import ServicePageLayout from '@/components/services/ServicePageLayout';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Modular Kitchen Design in Bhubaneswar | BWP Marine Ply & Blum',
  description:
    'Factory-precision modular kitchen design in Bhubaneswar using IS 710 BWP marine-grade plywood, Blum/Hafele soft-close hardware, and Calacatta quartz countertops.',
  path: '/services/modular-kitchen-bhubaneswar',
  ogTitle: 'Modular Kitchen Design in Bhubaneswar | Clay and Bricks',
  ogDescription:
    'Bespoke modular kitchens built in our Bhubaneswar facility with BWP marine ply and German hardware.',
});

const serviceSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://clayandbricks.com/services/modular-kitchen-bhubaneswar/#service',
      name: 'Modular Kitchen Design in Bhubaneswar',
      serviceType: 'Modular Kitchen Design',
      provider: { '@id': 'https://clayandbricks.com/#localbusiness' },
      areaServed: { '@type': 'City', name: 'Bhubaneswar' },
      description:
        'Factory-engineered modular kitchen design and installation in Bhubaneswar using IS 710 BWP marine plywood, Blum/Hafele hardware, and quartz or marble counters.',
      url: 'https://clayandbricks.com/services/modular-kitchen-bhubaneswar',
    },
  ],
};

export default function ModularKitchenBhubaneswarPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Modular Kitchen — Bhubaneswar', url: '/services/modular-kitchen-bhubaneswar' },
        ]}
      />
      <ServicePageLayout
        heroTagline="Modular Kitchen Design · Bhubaneswar"
        title={
          <>
            Bespoke Modular Kitchens{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>in Bhubaneswar.</em>
          </>
        }
        subtitle="Factory-precision modular kitchens engineered for Bhubaneswar's heat and monsoon humidity—crafted with IS 710 BWP marine plywood, PU edge-banding, Blum & Hafele hardware, and stone countertops."
        description="Why Factory-Built Kitchens Outlast Site Carpentry"
        longDescription={`
          <p>In Bhubaneswar's summer heat (40°C+) and monsoon humidity (80%+), standard commercial plywood or particle board swells, delaminates, and traps moisture around sinks and dishwashers within a few years.</p>
          <p style="margin-top:16px">Clay &amp; Bricks manufactures every kitchen cabinet in our dedicated facility using 100% IS 710 Boiling Water Proof (BWP) marine-grade plywood, sealed with automated PUR edge-banding and CNC-machined to ±1mm tolerances—never hand-sawed on your apartment floor.</p>
          <p style="margin-top:16px">Choose from L-shaped, U-shaped, parallel, straight, and island layouts in matte anti-scratch acrylic, polyurethane lacquer, or natural veneer—paired with Calacatta quartz, granite, and genuine Blum or Hafele soft-close mechanisms.</p>
          <p style="margin-top:16px">Modular kitchen projects in Bhubaneswar start from ₹2.5 lakhs for compact apartment kitchens and ₹6.5–15+ lakhs for full island and butler pantry suites.</p>
        `}
        benefits={[
          '100% IS 710 BWP marine-grade plywood resists Bhubaneswar humidity',
          'CNC-machined cabinets (±1mm tolerance) with moisture-sealed PU edges',
          'Genuine Blum, Hafele & Hettich soft-close hardware',
          'Calacatta quartz, Statuario & granite anti-stain countertops',
          'Photorealistic 3D kitchen model approved before production',
          'Clean 3–5 day installation by trained factory installers',
        ]}
        process={[
          { title: 'Laser Kitchen Survey', desc: 'Exact site measurement of plumbing points, chimney ducting, window sills, and beam drops.' },
          { title: '3D Ergonomic Design', desc: 'Work-triangle planning, tall pantry layouts, appliance garages, and 3D lighting visualization.' },
          { title: 'Material Sign-Off', desc: 'Touch physical shutter, quartz countertop, and Blum tandem drawer samples at our Jharpada studio.' },
          { title: 'Factory CNC Production', desc: 'Precision panel cutting, edge-banding, and pre-fit quality inspection off-site.' },
          { title: 'On-Site Fitout', desc: 'Fast, dust-free modular assembly, stone countertop installation, and hob/chimney integration.' },
          { title: 'Handover & Warranty', desc: 'Mechanism calibration and written warranty documentation.' },
        ]}
        faqs={[
          {
            q: 'What is the cost of a modular kitchen in Bhubaneswar?',
            a: 'Modular kitchens in Bhubaneswar start around ₹2.5–4 lakhs for compact straight layouts, ₹4.5–7.5 lakhs for L-shaped apartment kitchens, and ₹8–18+ lakhs for large U-shaped or island kitchens with quartz countertops and imported tall pantry systems.',
          },
          {
            q: 'Which plywood should I choose for a kitchen in Bhubaneswar?',
            a: 'Always insist on IS 710 Boiling Water Proof (BWP) marine-grade plywood for wet zones and carcasses. Avoid particle board or MDF in Bhubaneswar’s humid climate.',
          },
          {
            q: 'How many weeks does a modular kitchen take from design to installation?',
            a: 'Factory production takes 3–4 weeks after 3D and material sign-off, followed by 3–7 days of clean on-site installation.',
          },
          {
            q: 'Do you handle civil tiling, plumbing, and chimney core-cutting in apartments?',
            a: 'Yes. Our turnkey team executes backsplash tiling, electrical rewiring, plumbing point shifts, and chimney ducting across all Bhubaneswar apartment complexes.',
          },
        ]}
        schemaData={serviceSchema}
      />
    </>
  );
}
