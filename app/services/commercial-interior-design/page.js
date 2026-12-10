import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import ServicePageLayout from '@/components/services/ServicePageLayout';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Commercial & Office Interior Design in Bhubaneswar',
  description:
    'Corporate office, executive boardroom, clinic, retail showroom, and boutique hospitality interior design in Bhubaneswar by Clay and Bricks.',
  path: '/services/commercial-interior-design',
  ogTitle: 'Commercial & Office Interior Designers in Bhubaneswar | Clay and Bricks',
  ogDescription:
    'Turnkey corporate office, retail, and hospitality interior design in Bhubaneswar with acoustic zoning and fast delivery.',
});

const serviceSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://clayandbricks.com/services/commercial-interior-design/#service',
      name: 'Commercial & Office Interior Design in Bhubaneswar',
      serviceType: 'Commercial Interior Design',
      provider: { '@id': 'https://clayandbricks.com/#localbusiness' },
      areaServed: { '@type': 'City', name: 'Bhubaneswar' },
      description:
        'Corporate office, retail showroom, clinic, and hospitality interior design in Bhubaneswar with acoustic partitions, MEP planning, and scheduled turnkey fit-outs.',
      url: 'https://clayandbricks.com/services/commercial-interior-design',
    },
  ],
};

export default function CommercialInteriorDesignPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Commercial Interiors', url: '/services/commercial-interior-design' },
        ]}
      />
      <ServicePageLayout
        heroTagline="Commercial & Office Interiors · Bhubaneswar"
        title={
          <>
            Commercial &amp; Office Interiors{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>in Bhubaneswar.</em>
          </>
        }
        subtitle="Corporate offices, executive boardrooms, retail flagships, clinics, and hospitality spaces across Janpath, Saheed Nagar, and Patia—engineered for brand presence, acoustic clarity, and durable daily performance."
        description="Workspaces &amp; Venues Built for Brand Authority"
        longDescription={`
          <p>Commercial spaces demand a different engineering standard than homes: high-traffic surface durability, clear acoustic isolation for meeting rooms, glare-free ergonomic lighting, concealed IT/data routing, and strict adherence to handover schedules so your business opens on time.</p>
          <p style="margin-top:16px">Across Bhubaneswar's commercial hubs—Janpath, Saheed Nagar, Jayadev Vihar, and Patia Infocity—we deliver corporate offices, executive boardrooms, retail showrooms, medical clinics, and boutique hospitality interiors built around acoustic comfort and clean brand expression.</p>
          <p style="margin-top:16px">Commercial interior fit-outs in Bhubaneswar start from ₹2,000 per sq ft for modern open-plan offices and ₹3,500+ per sq ft for executive suites, medical clinics, and client-facing hospitality venues.</p>
        `}
        benefits={[
          'Brand-aligned spatial design across reception, cabins & boardrooms',
          'Acoustic glass partitions and sound-absorbing wall treatments',
          'High-traffic commercial finishes with easy maintenance',
          'Coordinated electrical, data, HVAC & fire safety drawings',
          'Phased weekend/after-hours execution for active offices',
          'Fixed itemized BOQ and strict launch-date scheduling',
        ]}
        process={[
          { title: 'Workflow & Brand Audit', desc: 'Headcount, cabin hierarchy, acoustic privacy needs, and brand identity mapping.' },
          { title: 'Space Planning & 3D', desc: 'Optimized seating layout and 3D renders of reception, executive cabins, and conference rooms.' },
          { title: 'MEP & IT Integration', desc: 'Complete HVAC ducting, network cabling, lighting lux plan, and itemized BOQ.' },
          { title: 'Factory Joinery & Fit-Out', desc: 'Modular workstations, reception stone counters, and acoustic paneling built off-site.' },
          { title: 'Rapid Site Assembly', desc: 'Coordinated civil, partition, AV, and furniture installation with minimal downtime.' },
          { title: 'Testing & Handover', desc: 'Load testing, acoustic check, and snag-free workspace handover.' },
        ]}
        faqs={[
          {
            q: 'What is the cost of office interior design per sq ft in Bhubaneswar?',
            a: 'Commercial office interiors in Bhubaneswar typically range from ₹2,000 to ₹4,500+ per sq ft depending on acoustic glass partitions, workstation systems, stone reception finishes, HVAC, and custom executive cabinetry.',
          },
          {
            q: 'What commercial spaces do you design in Bhubaneswar?',
            a: 'We design corporate headquarters, IT/tech offices in Patia & Infocity, law & CA suites, clinics, retail showrooms along Janpath & Saheed Nagar, and boutique hotels.',
          },
          {
            q: 'Can you renovate an occupied Bhubaneswar office without stopping work?',
            a: 'Yes. We execute commercial renovations in sealed phases—scheduling noisy work after hours or over weekends so your team keeps operating smoothly.',
          },
        ]}
        schemaData={serviceSchema}
      />
    </>
  );
}
