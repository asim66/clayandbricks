import Link from 'next/link';
import { MapPin, ArrowUpRight } from 'lucide-react';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import ConsultationCTA from '@/components/home/ConsultationCTA';
import { NEIGHBORHOODS } from '@/lib/neighborhoods';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Interior Designers Across Bhubaneswar Neighborhoods',
  description:
    'Explore Clay and Bricks interior design, modular kitchen, and turnkey construction services across Patia, Nayapalli, Saheed Nagar, Jayadev Vihar, Khandagiri, and Chandrasekharpur in Bhubaneswar.',
  path: '/neighborhoods',
});

export default function NeighborhoodsIndexPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Areas We Serve', url: '/neighborhoods' },
        ]}
      />

      <section
        style={{
          background: 'var(--charcoal)',
          paddingTop: 'clamp(120px, 18vh, 200px)',
          paddingBottom: 'clamp(60px, 8vh, 100px)',
          paddingLeft: 'clamp(16px, 4.5vw, 96px)',
          paddingRight: 'clamp(16px, 4.5vw, 96px)',
          borderBottom: '1px solid rgba(242,237,232,0.08)',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(0.75rem, 1vw, 0.85rem)',
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '20px',
          }}
        >
          Bhubaneswar &amp; Odisha Coverage
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
            fontWeight: 300,
            color: 'var(--off-white)',
            lineHeight: 1.08,
            letterSpacing: '-0.025em',
            maxWidth: '850px',
            marginBottom: '24px',
          }}
        >
          Turnkey Interior Design Across{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>
            Bhubaneswar Neighborhoods
          </em>
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(1rem, 1.4vw, 1.18rem)',
            color: 'rgba(242,237,232,0.72)',
            lineHeight: 1.7,
            maxWidth: '680px',
          }}
        >
          From apartment corridors in Patia and Chandrasekharpur to heritage plots in Nayapalli,
          Saheed Nagar, Jayadev Vihar, and Khandagiri — select a locality below to view local
          housing expertise and completed projects.
        </p>
      </section>

      <section
        style={{
          background: 'var(--charcoal)',
          padding: 'clamp(60px, 10vh, 120px) clamp(16px, 4.5vw, 96px)',
        }}
      >
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '24px',
          }}
        >
          {NEIGHBORHOODS.map((n) => (
            <Link
              key={n.slug}
              href={`/neighborhoods/${n.slug}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '20px',
                background: 'rgba(242,237,232,0.03)',
                border: '1px solid rgba(242,237,232,0.1)',
                padding: 'clamp(24px, 3vw, 36px)',
                textDecoration: 'none',
                borderRadius: '3px',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                    }}
                  >
                    <MapPin size={14} />
                    {n.city} {n.pincode}
                  </span>
                  <ArrowUpRight size={16} color="var(--gold)" />
                </div>

                <h2
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                    fontWeight: 400,
                    color: 'var(--off-white)',
                    marginBottom: '12px',
                  }}
                >
                  {n.name}
                </h2>

                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.92rem',
                    color: 'rgba(242,237,232,0.68)',
                    lineHeight: 1.65,
                  }}
                >
                  {n.description}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  paddingTop: '14px',
                  borderTop: '1px solid rgba(242,237,232,0.08)',
                }}
              >
                {n.housingTypes.slice(0, 3).map((type) => (
                  <span
                    key={type}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.75rem',
                      color: 'rgba(242,237,232,0.75)',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(242,237,232,0.1)',
                      padding: '4px 10px',
                      borderRadius: '2px',
                    }}
                  >
                    {type}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ConsultationCTA />
    </>
  );
}
