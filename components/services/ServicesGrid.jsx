'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const SERVICES = [
  {
    href: '/services/interior-design-bhubaneswar',
    title: 'Home, Flat & Duplex Interiors',
    subtitle: 'Primary Specialty · From ₹1,800 / sq ft',
    desc: 'Complete turnkey interiors for 2/3 BHK apartments, duplexes, and private villas across Bhubaneswar. Includes 4K 3D digital twins, factory CNC joinery, Vastu layout, false ceilings, and a 10-year warranty.',
    keywords: ['Home Interiors Bhubaneswar', 'Duplex Interior Design', '2026 Cost Guide'],
    num: '01',
  },
  {
    href: '/services/modular-kitchen-bhubaneswar',
    title: 'Precision Modular Kitchens',
    subtitle: 'IS 710 Marine BWP Ply + Blum Hardware',
    desc: 'Factory-engineered modular kitchens built for Bhubaneswar’s tropical heat and monsoon humidity. Matte acrylic, natural veneer, fluted glass vitrines, and Calacatta marble or quartz counters.',
    keywords: ['Modular Kitchen Bhubaneswar', 'BWP Marine Ply', 'Blum Hardware'],
    num: '02',
  },
  {
    href: '/services/architectural-design-bhubaneswar',
    title: 'Architecture & Civil Build',
    subtitle: 'Supporting Turnkey Scope · CoA & BDA',
    desc: 'Council of Architecture registered villa design, BDA/BMC sanction drawings, laterite & sandstone elevation styling, and supporting RCC structural civil build when building from raw plots.',
    keywords: ['Architects in Bhubaneswar', 'BDA Approval Drawings', 'Turnkey Civil Build'],
    num: '03',
  },
  {
    href: '/services/commercial-interior-design',
    title: 'Commercial & Office Interiors',
    subtitle: 'Offices, Retail & Hospitality',
    desc: 'Corporate offices, executive boardrooms, clinics, showrooms, and boutique hotels in Bhubaneswar with acoustic zoning, brand-integrated finishes, and scheduled turnkey delivery.',
    keywords: ['Office Interior Bhubaneswar', 'Commercial Interiors', 'Retail & Hospitality'],
    num: '04',
  },
];

export default function ServicesGrid() {
  return (
    <section
      style={{
        background: 'var(--charcoal)',
        padding: 'clamp(56px, 8vh, 96px) clamp(16px, 4.5vw, 72px)',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '20px',
        }}
      >
        {SERVICES.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            data-cursor-expand
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              background: '#1c1b18',
              border: '1px solid rgba(242,237,232,0.09)',
              borderRadius: '4px',
              padding: 'clamp(26px, 3.5vw, 40px)',
              textDecoration: 'none',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '20px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                  }}
                >
                  {s.subtitle}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.8rem',
                    fontWeight: 300,
                    color: 'rgba(184,151,90,0.35)',
                    lineHeight: 1,
                  }}
                >
                  {s.num}
                </span>
              </div>

              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.5rem, 2.3vw, 2rem)',
                  fontWeight: 300,
                  color: 'var(--off-white)',
                  lineHeight: 1.18,
                  marginBottom: '14px',
                }}
              >
                {s.title}
              </h2>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.92rem',
                  color: 'rgba(242,237,232,0.7)',
                  lineHeight: 1.68,
                  marginBottom: '22px',
                }}
              >
                {s.desc}
              </p>
            </div>

            <div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                {s.keywords.map((k) => (
                  <span
                    key={k}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.72rem',
                      color: 'rgba(242,237,232,0.78)',
                      border: '1px solid rgba(184,151,90,0.22)',
                      background: 'rgba(184,151,90,0.06)',
                      padding: '4px 10px',
                      borderRadius: '2px',
                    }}
                  >
                    {k}
                  </span>
                ))}
              </div>

              <div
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
                }}
              >
                <span>Explore Details</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
