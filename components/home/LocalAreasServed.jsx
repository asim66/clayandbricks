import { MapPin, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import SectionLabel from '@/components/ui/SectionLabel';

const BHUBANESWAR_AREAS = [
  'Patia & Infocity',
  'Saheed Nagar',
  'Jayadev Vihar',
  'Nayapalli',
  'Chandrasekharpur',
  'Shree Vihar',
  'Khandagiri & Jagamara',
  'Jharpada (Studio HQ)',
  'Patharagadia',
  'Sailashree & Niladri Vihar',
  'Rasulgarh & Janpath',
  'Kalinga Nagar',
];

export default function LocalAreasServed() {
  return (
    <section
      id="areas-served"
      style={{
        background: '#171614',
        padding: 'clamp(56px, 8vh, 88px) clamp(16px, 4.5vw, 72px)',
        borderTop: '1px solid rgba(242,237,232,0.06)',
      }}
    >
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '28px',
          }}
        >
          <div>
            <SectionLabel number="06" label="Bhubaneswar Coverage" color="var(--terracotta)" />
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.85rem, 3.6vw, 3rem)',
                fontWeight: 300,
                color: 'var(--off-white)',
                letterSpacing: '-0.02em',
                marginTop: '12px',
              }}
            >
              Serving Every Residential Hub in{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Bhubaneswar.</em>
            </h2>
          </div>

          <Link
            href="/projects"
            data-cursor-expand
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              textDecoration: 'none',
              borderBottom: '1px solid rgba(184,151,90,0.4)',
              paddingBottom: '4px',
            }}
          >
            <span>See Completed Bhubaneswar Sites</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div
          style={{
            background: 'rgba(26,25,23,0.65)',
            border: '1px solid rgba(242,237,232,0.08)',
            padding: 'clamp(20px, 3vw, 32px)',
            borderRadius: '4px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <MapPin size={16} color="var(--gold)" aria-hidden="true" />
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.76rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                fontWeight: 600,
              }}
            >
              Active Turnkey &amp; Design Sites Across Bhubaneswar (751001–751030)
            </span>
          </div>

          <ul
            style={{
              listStyle: 'none',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            {BHUBANESWAR_AREAS.map((area) => (
              <li
                key={area}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.86rem',
                  color: 'rgba(242,237,232,0.88)',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(242,237,232,0.12)',
                  padding: '8px 14px',
                  borderRadius: '2px',
                }}
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
