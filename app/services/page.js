import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import ServicesGrid from '@/components/services/ServicesGrid';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Interior Design, Modular Kitchen & Architecture Services in Bhubaneswar',
  description:
    'Explore Clay and Bricks interior design, modular kitchens, duplex interiors, villa architecture, and commercial design services in Bhubaneswar with factory CNC millwork and a 10-year warranty.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
        ]}
      />

      <section
        style={{
          background: 'var(--charcoal)',
          paddingTop: 'clamp(120px, 16vh, 180px)',
          paddingBottom: 'clamp(50px, 7vh, 80px)',
          paddingLeft: 'clamp(16px, 4.5vw, 72px)',
          paddingRight: 'clamp(16px, 4.5vw, 72px)',
          borderBottom: '1px solid rgba(242,237,232,0.08)',
        }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.72rem, 1vw, 0.82rem)',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              marginBottom: '18px',
            }}
          >
            Clay &amp; Bricks · Bhubaneswar, Odisha
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
              fontWeight: 300,
              color: 'var(--off-white)',
              lineHeight: 1.06,
              letterSpacing: '-0.025em',
              maxWidth: '820px',
              marginBottom: '22px',
            }}
          >
            Turnkey Interior &amp; Design Services in{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Bhubaneswar.</em>
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.98rem, 1.35vw, 1.15rem)',
              color: 'rgba(242,237,232,0.74)',
              lineHeight: 1.7,
              maxWidth: '640px',
            }}
          >
            Four focused disciplines led by interior design and precision modular kitchens—backed by
            in-house architectural planning and structural execution under single-point accountability.
          </p>
        </div>
      </section>

      <ServicesGrid />
    </>
  );
}
