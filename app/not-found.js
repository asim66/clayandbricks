import Link from 'next/link';
import { ArrowRight, Home, Sparkles } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';

export const metadata = {
  title: '404 — Page Not Found',
  description:
    'The requested page could not be found. Explore our Bhubaneswar interior design packages, portfolio, or book a studio consultation.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '80vh',
        background: 'var(--charcoal)',
        color: 'var(--off-white)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(120px, 16vh, 180px) clamp(16px, 4.5vw, 72px)',
      }}
    >
      <div style={{ maxWidth: '760px', width: '100%', margin: '0 auto', textAlign: 'center' }}>
        <div className="flex justify-center">
          <SectionLabel number="404" label="Page Not Found" color="var(--gold)" />
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.6rem, 6vw, 5rem)',
            fontWeight: 300,
            color: 'var(--off-white)',
            lineHeight: 1.08,
            letterSpacing: '-0.025em',
            marginTop: '16px',
            marginBottom: '18px',
          }}
        >
          Page Not Found.{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Return to Studio.</em>
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(0.95rem, 1.25vw, 1.1rem)',
            color: 'rgba(242,237,232,0.72)',
            lineHeight: 1.68,
            maxWidth: '580px',
            margin: '0 auto 36px',
          }}
        >
          This URL has been consolidated or moved. Explore our Bhubaneswar interior design services, portfolio projects, or reach our Jharpada studio directly.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'var(--gold)',
              color: 'var(--charcoal)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.86rem',
              fontWeight: 600,
              padding: '14px 26px',
              minHeight: '48px',
              textDecoration: 'none',
              borderRadius: '2px',
            }}
          >
            <Home size={15} aria-hidden="true" />
            <span>Return Home</span>
          </Link>

          <Link
            href="/services/interior-design-bhubaneswar"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              border: '1px solid rgba(184,151,90,0.4)',
              color: 'var(--gold)',
              background: 'rgba(184,151,90,0.08)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.86rem',
              fontWeight: 500,
              padding: '14px 24px',
              minHeight: '48px',
              textDecoration: 'none',
              borderRadius: '2px',
            }}
          >
            <Sparkles size={15} aria-hidden="true" />
            <span>Interior Packages</span>
          </Link>

          <Link
            href="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              border: '1px solid rgba(242,237,232,0.22)',
              color: 'var(--off-white)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.86rem',
              fontWeight: 500,
              padding: '14px 24px',
              minHeight: '48px',
              textDecoration: 'none',
              borderRadius: '2px',
            }}
          >
            <span>Book Consultation</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(242,237,232,0.1)',
            paddingTop: '28px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '14px',
            textAlign: 'left',
          }}
        >
          {[
            { label: 'Bhubaneswar Projects', href: '/projects', desc: 'Villas & Apartments' },
            { label: 'All Services', href: '/services', desc: 'Interiors & Kitchens' },
            { label: 'Modular Kitchens', href: '/services/modular-kitchen-bhubaneswar', desc: 'IS 710 Marine Ply' },
            { label: 'Call Studio', href: 'tel:+918867355661', desc: '+91 88673 55661' },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              style={{
                textDecoration: 'none',
                background: 'rgba(242,237,232,0.03)',
                border: '1px solid rgba(242,237,232,0.08)',
                padding: '15px 16px',
                borderRadius: '2px',
                display: 'block',
              }}
            >
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.86rem', fontWeight: 600, color: 'var(--off-white)', marginBottom: '2px' }}>
                {item.label}
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.74rem', color: 'rgba(242,237,232,0.58)' }}>
                {item.desc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
