import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import ServicePageLayout from '@/components/services/ServicePageLayout';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Architects & Turnkey Civil Build in Bhubaneswar | BDA Approvals',
  description:
    'CoA-registered architects and structural engineers in Bhubaneswar. Villa architecture, BDA/BMC approval drawings, laterite & sandstone facades, and supporting turnkey RCC construction.',
  path: '/services/architectural-design-bhubaneswar',
  ogTitle: 'Architects & Turnkey Civil Build in Bhubaneswar | Clay and Bricks',
  ogDescription:
    'Villa architecture, BDA sanction drawings, and supporting turnkey civil construction in Bhubaneswar with a 10-year structural warranty.',
});

const serviceSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://clayandbricks.com/services/architectural-design-bhubaneswar/#service',
      name: 'Architectural Design & Turnkey Civil Build in Bhubaneswar',
      serviceType: 'Architecture & Civil Construction',
      provider: { '@id': 'https://clayandbricks.com/#localbusiness' },
      areaServed: { '@type': 'City', name: 'Bhubaneswar' },
      description:
        'Council of Architecture registered residential architecture, BDA approval drawings, facade elevation design, and supporting RCC civil construction in Bhubaneswar.',
      url: 'https://clayandbricks.com/services/architectural-design-bhubaneswar',
    },
  ],
};

export default function ArchitecturalDesignBhubaneswarPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Architecture & Civil Build', url: '/services/architectural-design-bhubaneswar' },
        ]}
      />
      <ServicePageLayout
        heroTagline="Architecture & Supporting Civil Build · Bhubaneswar"
        title={
          <>
            Architectural Design &amp; Civil Build{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>in Bhubaneswar.</em>
          </>
        }
        subtitle="Building a custom villa or remodeling a plot before interior execution? Our Council of Architecture (CoA) architects and licensed civil engineers deliver BDA-sanctioned drawings, climate-responsive elevations, and turnkey RCC structures under one roof."
        description="Seamless Bridge from Raw Plot to Finished Interiors"
        longDescription={`
          <p>When homeowners hire separate architects, structural engineers, civil contractors, and interior designers, delays and design mismatches happen at every handoff. Walls land in the wrong spot for cabinetry, beams clash with false ceilings, and budgets escalate.</p>
          <p style="margin-top:16px">At Clay &amp; Bricks, architecture and supporting civil build exist to give our turnkey interiors a flawless structural foundation. Our CoA-registered architects prepare full BDA (Bhubaneswar Development Authority) and BMC sanction dossiers—covering FAR rules, setbacks, stability certificates, and elevation design tailored to Bhubaneswar's tropical sun and monsoon winds.</p>
          <p style="margin-top:16px">When you commission us for ground-up villa construction in Bhubaneswar, our in-house civil team handles geotechnical soil testing, seismic-grade M25/M30 RCC framing, multi-layer waterproofing, and red brick or AAC block masonry—starting from ₹2,200/sq ft for core structure and ₹3,800+/sq ft for comprehensive villa construction in 2026.</p>
        `}
        benefits={[
          'Council of Architecture (CoA) registered architects in Bhubaneswar',
          'Complete BDA & BMC approval drawing package prepared in-house',
          'Vastu-aligned spatial planning, cross-ventilation & solar orientation',
          'Indigenous laterite, sandstone & contemporary facade detailing',
          'Supporting turnkey RCC construction with licensed civil supervision',
          '10-Year Structural & Waterproofing Warranty on turnkey builds',
        ]}
        process={[
          { title: 'Plot & Soil Assessment', desc: 'Sun-path study, prevailing wind direction, setback analysis, and geotechnical soil bearing tests.' },
          { title: 'Concept & 3D Massing', desc: 'Vastu floor plans, facade elevations, and full exterior-to-interior 3D visualization.' },
          { title: 'BDA Sanction Package', desc: 'Submission-ready architectural, structural, and stability drawings aligned with BDA bylaws.' },
          { title: 'Structural Execution (If Turnkey)', desc: 'Anti-termite treatment, pile/raft foundations, RCC framing, and triple-layer waterproofing.' },
          { title: 'MEP & Envelope', desc: 'Concealed VRV/VRF HVAC conduits, electrical rough-ins, glazing, and facade stone cladding.' },
          { title: 'Seamless Interior Transition', desc: 'Our interior studio takes over immediately with zero structural rework required.' },
        ]}
        faqs={[
          {
            q: 'Do you prepare BDA (Bhubaneswar Development Authority) approval drawings?',
            a: 'Yes. Our BDA-registered architects prepare the full sanction set—site plans, floor plans, elevations, sections, and structural stability certificates compliant with current BDA setbacks and FAR guidelines.',
          },
          {
            q: 'What is the 2026 cost of house construction per sq ft in Bhubaneswar?',
            a: 'Core residential civil construction in Bhubaneswar starts around ₹2,200–₹2,800 per sq ft for standard specifications, while comprehensive villa builds with premium finishing and interiors range from ₹3,800 to ₹5,500+ per sq ft based on itemized BOQs.',
          },
          {
            q: 'Can I hire Clay and Bricks for architectural design only if I already have a contractor?',
            a: 'Yes. You can engage us for architectural planning, BDA drawings, and working documentation only, or bundle architecture with turnkey interior design and civil execution for single-point accountability.',
          },
          {
            q: 'How long does it take to design and build a duplex or villa in Bhubaneswar?',
            a: 'Architectural design and BDA approval typically take 2–4 months; ground-up G+1 or duplex villa construction takes 14–20 months including monsoon scheduling, followed by final interior styling.',
          },
        ]}
        schemaData={serviceSchema}
      />
    </>
  );
}
