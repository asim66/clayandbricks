'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionLabel from '@/components/ui/SectionLabel';

const CAPABILITIES = [
  {
    title: '4K Raytraced Digital Twins',
    category: 'Design & Visualization',
    desc: 'Every room, lighting angle, and stone slab is modeled to millimeter fidelity in our Bhubaneswar studio before production begins.',
    src: '/studio/design-studio.jpg',
  },
  {
    title: 'In-House CNC Millwork & Site Craft',
    category: 'Factory & Civil Standards',
    desc: 'IS 710 marine plywood cut to ±1mm off-site, paired with on-site laterite stone craft, concealed MEP, and 400-point quality audits.',
    src: '/studio/construction-site.jpg',
  },
];

export default function TeamGrid() {
  return (
    <section
      style={{
        background: 'var(--charcoal)',
        padding: 'clamp(64px, 10vh, 120px) clamp(16px, 4.5vw, 72px)',
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div style={{ marginBottom: 'clamp(36px, 5vh, 56px)' }}>
          <SectionLabel number="03" label="Studio Capabilities" color="var(--terracotta)" />
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.1rem, 4.5vw, 4rem)',
              fontWeight: 300,
              color: 'var(--off-white)',
              marginTop: '14px',
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
            }}
          >
            Design Precision Meets{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>Field Execution.</em>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'clamp(24px, 4vw, 48px)',
          }}
        >
          {CAPABILITIES.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              style={{ display: 'flex', flexDirection: 'column' }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/10',
                  overflow: 'hidden',
                  marginBottom: '20px',
                  background: 'var(--charcoal-light)',
                  borderRadius: '4px',
                }}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.74rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  fontWeight: 600,
                  marginBottom: '6px',
                }}
              >
                {item.category}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.45rem, 2.3vw, 1.9rem)',
                  fontWeight: 300,
                  color: 'var(--off-white)',
                  marginBottom: '10px',
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.94rem',
                  lineHeight: 1.7,
                  color: 'rgba(242,237,232,0.8)',
                }}
              >
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
