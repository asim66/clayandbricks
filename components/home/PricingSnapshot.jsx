'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';

const BENCHMARKS = [
  {
    type: '2 BHK Apartment',
    range: '₹5.5L – ₹12.5L',
    rate: 'From ₹1,800 / sq ft · 60 Days',
    summary: 'BWP modular kitchen, bedroom wardrobes, designer false ceiling, TV console & luxury lighting.',
  },
  {
    type: '3 BHK Residence',
    range: '₹12.5L – ₹28L+',
    rate: '₹2,200 – ₹2,800 / sq ft · 75–90 Days',
    summary: 'Fluted timber wall accents, Blum kitchen hardware, walk-in closets, Vastu mandir & Italian marble.',
    featured: true,
  },
  {
    type: 'Villa & Duplex',
    range: '₹28L – ₹75L+',
    rate: '₹2,800 – ₹4,500+ / sq ft · 120–150 Days',
    summary: 'Statuario marble flooring, PVD brass partitions, double-height lighting, smart home & bespoke furniture.',
  },
];

export default function PricingSnapshot() {
  return (
    <section
      id="bhubaneswar-pricing"
      style={{
        background: 'var(--charcoal)',
        padding: 'clamp(64px, 10vh, 100px) clamp(16px, 4.5vw, 72px)',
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
            marginBottom: 'clamp(32px, 5vh, 48px)',
          }}
        >
          <div>
            <SectionLabel number="04" label="2026 Bhubaneswar Cost Benchmarks" color="var(--gold)" />
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)',
                fontWeight: 300,
                color: 'var(--off-white)',
                lineHeight: 1.1,
                marginTop: '14px',
                letterSpacing: '-0.02em',
              }}
            >
              Transparent{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Turnkey Interior</em>{' '}
              Investments.
            </h2>
          </div>

          <Link
            href="/services/interior-design-bhubaneswar"
            data-cursor-expand
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              textDecoration: 'none',
              borderBottom: '1px solid rgba(184,151,90,0.45)',
              paddingBottom: '4px',
            }}
          >
            <span>View Detailed Inclusions &amp; Specs</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '20px',
          }}
        >
          {BENCHMARKS.map((item) => (
            <div
              key={item.type}
              style={{
                background: item.featured ? 'rgba(35,33,29,0.95)' : '#1b1a17',
                border: item.featured ? '1.5px solid var(--gold)' : '1px solid rgba(242,237,232,0.1)',
                borderRadius: '4px',
                padding: 'clamp(24px, 3vw, 32px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                    marginBottom: '8px',
                  }}
                >
                  {item.type}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.85rem, 2.8vw, 2.4rem)',
                    fontWeight: 300,
                    color: 'var(--off-white)',
                    lineHeight: 1.05,
                    marginBottom: '6px',
                  }}
                >
                  {item.range}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    color: 'rgba(242,237,232,0.62)',
                    marginBottom: '14px',
                  }}
                >
                  {item.rate}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.88rem',
                    color: 'rgba(242,237,232,0.78)',
                    lineHeight: 1.6,
                  }}
                >
                  {item.summary}
                </p>
              </div>

              <Link
                href="/contact"
                data-cursor-expand
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '12px 18px',
                  minHeight: '44px',
                  background: item.featured ? 'var(--gold)' : 'rgba(242,237,232,0.06)',
                  color: item.featured ? 'var(--charcoal)' : 'var(--off-white)',
                  border: item.featured ? 'none' : '1px solid rgba(242,237,232,0.18)',
                  borderRadius: '2px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                <span>Request Itemized Estimate</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
