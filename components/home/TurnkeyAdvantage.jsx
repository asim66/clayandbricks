'use client';

import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';

const STEPS = [
  {
    number: '01',
    timeframe: 'Week 1',
    title: 'Site Visit & Vastu Zoning',
    desc: 'Measured laser survey in Bhubaneswar, lifestyle discovery, and Vastu-aligned 2D layout options.',
  },
  {
    number: '02',
    timeframe: 'Weeks 2–3',
    title: '4K 3D Twin & Locked BOQ',
    desc: 'Approve photorealistic room renders and a fixed, itemized Bill of Quantities with zero hidden escalations.',
  },
  {
    number: '03',
    timeframe: 'Weeks 4–9',
    title: 'Factory CNC Millwork & Site Work',
    desc: 'IS 710 BWP cabinetry crafted off-site on German CNC machinery while civil, ceiling & stone teams execute on-site.',
  },
  {
    number: '04',
    timeframe: 'Handover',
    title: 'Quality Audit & 10-Yr Warranty',
    desc: 'Snag-cleared white-glove handover with written 10-year structural and waterproofing protection.',
  },
];

const GUARANTEES = [
  '100% IS 710 Marine BWP Plywood & Blum / Hafele Hardware',
  'Zero Subcontractor Finger-Pointing — One In-House Team',
  'Weekly Photo & Video Progress Updates on WhatsApp',
];

export default function TurnkeyAdvantage() {
  return (
    <section
      id="turnkey-process"
      style={{
        background: '#161513',
        padding: 'clamp(64px, 10vh, 110px) clamp(16px, 4.5vw, 72px)',
        borderTop: '1px solid rgba(242,237,232,0.06)',
        borderBottom: '1px solid rgba(242,237,232,0.06)',
      }}
    >
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: 'clamp(36px, 5vh, 56px)',
          }}
        >
          <div style={{ maxWidth: '700px' }}>
            <SectionLabel number="03" label="Why Clay &amp; Bricks" color="var(--terracotta)" />
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.1rem, 4.5vw, 4rem)',
                fontWeight: 300,
                color: 'var(--off-white)',
                lineHeight: 1.08,
                marginTop: '14px',
                letterSpacing: '-0.02em',
              }}
            >
              One Studio. Factory Precision.{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Zero Budget Drift.</em>
            </h2>
          </div>

          <div className="flex flex-wrap gap-6 sm:gap-10">
            {[
              ['150+', 'Bhubaneswar Projects'],
              ['15+', 'Years Experience'],
              ['10-Yr', 'Warranty'],
            ].map(([val, lbl]) => (
              <div key={lbl}>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.7rem, 2.8vw, 2.4rem)',
                    fontWeight: 300,
                    color: 'var(--gold)',
                    lineHeight: 1,
                    display: 'block',
                  }}
                >
                  {val}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.7rem',
                    fontWeight: 500,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'rgba(242,237,232,0.65)',
                    marginTop: '4px',
                    display: 'block',
                  }}
                >
                  {lbl}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Step Process */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
            gap: '16px',
            marginBottom: '32px',
          }}
        >
          {STEPS.map((step) => (
            <div
              key={step.number}
              style={{
                background: '#1c1b18',
                border: '1px solid rgba(184,151,90,0.16)',
                borderRadius: '4px',
                padding: '26px 22px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '16px',
                }}
              >
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 300, color: 'var(--gold)' }}>
                  {step.number}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'rgba(242,237,232,0.72)',
                    border: '1px solid rgba(242,237,232,0.14)',
                    padding: '3px 10px',
                    borderRadius: '2px',
                  }}
                >
                  {step.timeframe}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.35rem',
                  fontWeight: 400,
                  color: 'var(--off-white)',
                  marginBottom: '8px',
                  lineHeight: 1.2,
                }}
              >
                {step.title}
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.88rem',
                  lineHeight: 1.65,
                  color: 'rgba(242,237,232,0.74)',
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Guarantee Strip */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            padding: '22px 24px',
            background: 'rgba(184,151,90,0.06)',
            border: '1px solid rgba(184,151,90,0.2)',
            borderRadius: '4px',
          }}
        >
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {GUARANTEES.map((g) => (
              <div key={g} className="flex items-center gap-2">
                <CheckCircle2 size={15} color="var(--gold)" aria-hidden="true" className="shrink-0" />
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.84rem', color: 'var(--off-white)' }}>
                  {g}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/studio"
            data-cursor-expand
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.78rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            <span>Our Studio &amp; Craft Standards</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
