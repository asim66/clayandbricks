'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, Layers, Compass, Building2, ArrowUpRight } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';

const SERVICES = [
  {
    id: 'interior-design',
    href: '/services/interior-design-bhubaneswar',
    icon: Home,
    number: '01',
    title: 'Home, Flat & Duplex Interiors',
    badge: 'Primary Specialty · From ₹1,800 / sq ft',
    accent: 'var(--gold)',
    description:
      'Complete turnkey interior design for 2 BHK/3 BHK apartments, duplexes, and villas in Bhubaneswar with 3D digital twins, factory millwork, and Vastu planning.',
  },
  {
    id: 'modular-kitchens',
    href: '/services/modular-kitchen-bhubaneswar',
    icon: Layers,
    number: '02',
    title: 'Precision Modular Kitchens',
    badge: 'IS 710 Marine BWP Ply + Blum',
    accent: 'var(--terracotta)',
    description:
      'CNC-machined modular kitchens built in our facility to resist Bhubaneswar humidity, fitted with Blum/Hafele hardware and Calacatta quartz or marble.',
  },
  {
    id: 'architectural-design',
    href: '/services/architectural-design-bhubaneswar',
    icon: Compass,
    number: '03',
    title: 'Architecture & Civil Build',
    badge: 'CoA Architects & BDA Sanctions',
    accent: 'var(--gold)',
    description:
      'Villa elevations, BDA approval drawings, and supporting RCC turnkey civil construction engineered for Odisha climate with a 10-year structural warranty.',
  },
  {
    id: 'commercial-interiors',
    href: '/services/commercial-interior-design',
    icon: Building2,
    number: '04',
    title: 'Commercial & Office Design',
    badge: 'Offices, Retail & Hospitality',
    accent: 'var(--terracotta)',
    description:
      'Executive offices, showrooms, clinics, and hospitality spaces across Bhubaneswar built with acoustic zoning and high-durability commercial finishes.',
  },
];

export default function ServicesGrid() {
  return (
    <section
      id="services"
      style={{
        background: 'var(--charcoal)',
        padding: 'clamp(64px, 10vh, 110px) clamp(16px, 4.5vw, 72px)',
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
            marginBottom: 'clamp(36px, 5vh, 56px)',
          }}
        >
          <div>
            <SectionLabel number="02" label="Our Bhubaneswar Services" color="var(--gold)" />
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
              Interiors First.{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Turnkey Complete.</em>
            </h2>
          </div>

          <Link
            href="/services"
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
            <span>Compare All Services</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 'clamp(16px, 2.5vw, 24px)',
          }}
        >
          {SERVICES.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Link
                  href={svc.href}
                  data-cursor-expand
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: '100%',
                    padding: 'clamp(24px, 3vw, 34px)',
                    background: '#1d1c19',
                    border: '1px solid rgba(242,237,232,0.09)',
                    borderRadius: '4px',
                    textDecoration: 'none',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '24px',
                      }}
                    >
                      <div
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '50%',
                          background: 'rgba(184,151,90,0.08)',
                          border: '1px solid rgba(184,151,90,0.28)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: svc.accent,
                        }}
                      >
                        <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.6rem',
                          fontWeight: 300,
                          color: 'rgba(242,237,232,0.28)',
                        }}
                      >
                        {svc.number}
                      </span>
                    </div>

                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: svc.accent,
                        marginBottom: '8px',
                      }}
                    >
                      {svc.badge}
                    </p>

                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1.45rem, 2vw, 1.8rem)',
                        fontWeight: 400,
                        color: 'var(--off-white)',
                        lineHeight: 1.18,
                        marginBottom: '12px',
                      }}
                    >
                      {svc.title}
                    </h3>

                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.9rem',
                        lineHeight: 1.65,
                        color: 'rgba(242,237,232,0.72)',
                      }}
                    >
                      {svc.description}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      marginTop: '24px',
                      paddingTop: '14px',
                      borderTop: '1px solid rgba(242,237,232,0.07)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                    }}
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
