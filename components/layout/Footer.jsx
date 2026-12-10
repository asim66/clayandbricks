'use client';

import Link from 'next/link';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import BrandLogo from '@/components/ui/BrandLogo';

function FooterCTA() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 200, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 200, damping: 18, mass: 0.6 });

  return (
    <Link href="/contact" style={{ textDecoration: 'none', display: 'inline-block' }} data-cursor-expand>
      <motion.div
        style={{ x: sx, y: sy }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - (r.left + r.width / 2)) * 0.3);
          my.set((e.clientY - (r.top + r.height / 2)) * 0.3);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            background: 'var(--gold)',
            color: 'var(--charcoal)',
            padding: '15px 30px',
            minHeight: '48px',
            borderRadius: '2px',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.82rem',
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          Book Free Consultation
          <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
        </span>
      </motion.div>
    </Link>
  );
}

const FOOTER_COLS = [
  {
    heading: 'Bhubaneswar Services',
    links: [
      { label: 'Home & Duplex Interiors', href: '/services/interior-design-bhubaneswar' },
      { label: 'Modular Kitchens', href: '/services/modular-kitchen-bhubaneswar' },
      { label: 'Architecture & Civil Build', href: '/services/architectural-design-bhubaneswar' },
      { label: 'Commercial & Office Interiors', href: '/services/commercial-interior-design' },
      { label: 'All Services Overview', href: '/services' },
    ],
  },
  {
    heading: 'Studio & Connect',
    links: [
      { label: 'Bhubaneswar Portfolio', href: '/projects' },
      { label: 'Studio & Craft Process', href: '/studio' },
      { label: 'Get Free Cost Estimate', href: '/contact' },
      { label: 'Google Business Profile', href: 'https://share.google/WEiFrgyIf4abzrGw2', external: true },
      { label: 'Instagram (@clayandbricks_)', href: 'https://www.instagram.com/clayandbricks_/', external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        background: 'var(--charcoal-light)',
        borderTop: '1px solid rgba(242,237,232,0.08)',
        paddingTop: 'clamp(64px, 10vh, 110px)',
      }}
    >
      <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '0 clamp(16px, 4.5vw, 72px)' }}>
        {/* Main Closing Consultation Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '28px',
            marginBottom: 'clamp(40px, 6vh, 64px)',
          }}
        >
          <div>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.74rem',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: '12px',
              }}
            >
              Start Your Bhubaneswar Project
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 4.8vw, 4.4rem)',
                fontWeight: 300,
                lineHeight: 1.06,
                letterSpacing: '-0.025em',
                color: 'var(--off-white)',
                maxWidth: '720px',
              }}
            >
              Let&apos;s Design Something{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Enduring</em>{' '}
              in Bhubaneswar.
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <FooterCTA />
            <a
              href="https://wa.me/918867355661"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-expand
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                border: '1px solid rgba(242,237,232,0.22)',
                padding: '15px 24px',
                minHeight: '48px',
                borderRadius: '2px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.8rem',
                fontWeight: 500,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--off-white)',
                textDecoration: 'none',
              }}
            >
              <MessageCircle size={15} color="var(--gold)" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Terracotta Rule */}
        <div
          style={{
            width: '100%',
            height: '1px',
            background: 'linear-gradient(90deg, var(--terracotta) 0%, transparent 70%)',
            marginBottom: 'clamp(36px, 5vh, 56px)',
            opacity: 0.45,
          }}
          aria-hidden="true"
        />

        {/* 3-Column Footer Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: 'clamp(28px, 4vw, 56px)',
            marginBottom: 'clamp(36px, 5vh, 56px)',
          }}
        >
          {/* Studio NAP Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <BrandLogo size={44} />
              <div>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.22rem', fontWeight: 400, color: 'var(--off-white)', lineHeight: 1.1 }}>
                  Clay and Bricks
                </p>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.64rem', fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold)', marginTop: '2px' }}>
                  Interior Designers · Bhubaneswar
                </p>
              </div>
            </div>
            <address style={{ fontStyle: 'normal', fontFamily: 'var(--font-sans)', fontSize: '0.88rem', lineHeight: 1.75, color: 'rgba(242,237,232,0.78)', marginBottom: '12px' }}>
              Plot No. 400/3226/6837, Lane 1, Mahadev Nagar<br />
              Jharpada, Bhubaneswar — 751006, Odisha
            </address>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <a
                href="tel:+918867355661"
                style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem', fontWeight: 500, color: 'var(--gold)', textDecoration: 'none' }}
              >
                +91 88673 55661
              </a>
              <a
                href="mailto:hi.clayandbricks@gmail.com"
                style={{ fontFamily: 'var(--font-sans)', fontSize: '0.86rem', color: 'rgba(242,237,232,0.8)', textDecoration: 'none' }}
              >
                hi.clayandbricks@gmail.com
              </a>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.78rem', color: 'rgba(242,237,232,0.58)', marginTop: '2px' }}>
                Mon–Sat · 10:00 AM – 7:30 PM
              </p>
            </div>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.heading}>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.74rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '16px' }}>
                {col.heading}
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: 'rgba(242,237,232,0.74)', textDecoration: 'none' }}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: 'rgba(242,237,232,0.74)', textDecoration: 'none' }}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            borderTop: '1px solid rgba(242,237,232,0.06)',
            padding: '20px 0 28px',
          }}
        >
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.74rem', letterSpacing: '0.1em', color: 'rgba(242,237,232,0.56)' }}>
            © {new Date().getFullYear()} Clay and Bricks Pvt Ltd · Bhubaneswar, Odisha.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <a
              href="/sitemap.xml"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', letterSpacing: '0.08em', color: 'rgba(242,237,232,0.48)', textDecoration: 'none' }}
            >
              XML Sitemap
            </a>
            <span style={{ color: 'rgba(242,237,232,0.2)' }} aria-hidden="true">•</span>
            <a
              href="/llms.txt"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', letterSpacing: '0.08em', color: 'rgba(242,237,232,0.48)', textDecoration: 'none' }}
            >
              LLMs Dossier
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
