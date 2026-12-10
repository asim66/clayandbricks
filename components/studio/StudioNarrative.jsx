'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionLabel from '@/components/ui/SectionLabel';

const SHOTS = [
  { src: '/studio/design-studio.jpg', alt: 'Interior architect reviewing 3D digital twin render in our Bhubaneswar studio' },
  { src: '/studio/construction-site.jpg', alt: 'Engineers reviewing blueprints on a Bhubaneswar site' },
];

export default function StudioNarrative() {
  return (
    <section
      style={{
        background: 'var(--charcoal)',
        padding: 'clamp(64px, 10vh, 120px) clamp(16px, 4.5vw, 72px)',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <SectionLabel number="01" label="Bhubaneswar Studio" color="var(--terracotta)" />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(36px, 6vw, 84px)',
            marginTop: 'clamp(28px, 4vh, 48px)',
            alignItems: 'center',
          }}
        >
          <div>
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.3rem, 4.8vw, 4.4rem)',
                fontWeight: 300,
                lineHeight: 1.08,
                letterSpacing: '-0.025em',
                color: 'var(--off-white)',
                marginBottom: '28px',
              }}
            >
              Fifteen years of{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>
                crafting Bhubaneswar&apos;s finest homes.
              </em>
            </h1>

            {[
              'Founded in 2010, Clay & Bricks brings interior design, German CNC factory millwork, 3D visualization, and architectural engineering under one roof in Jharpada, Bhubaneswar.',
              'Homeowners traditionally lose months coordinating separate designers, carpenters, and site contractors. Our unified studio eliminates every gap between what is approved in 3D and what is built on site.',
              'We pair climate-smart materials suited for Bhubaneswar—IS 710 marine plywood, genuine teak, Statuario marble, and local laterite stone—with transparent fixed BOQs and a 10-year structural warranty.',
            ].map((text, i) => (
              <p
                key={i}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(0.96rem, 1.2vw, 1.05rem)',
                  fontWeight: 400,
                  lineHeight: 1.72,
                  color: 'rgba(242,237,232,0.82)',
                  marginBottom: '20px',
                }}
              >
                {text}
              </p>
            ))}

            <div className="flex flex-wrap gap-8 sm:gap-12 mt-8">
              {[
                ['2010', 'Founded'],
                ['150+', 'Projects Delivered'],
                ['Jharpada', 'Bhubaneswar HQ'],
              ].map(([val, lbl]) => (
                <div key={lbl}>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.6rem, 2.8vw, 2.3rem)', color: 'var(--gold)', display: 'block', fontWeight: 300, lineHeight: 1 }}>
                    {val}
                  </span>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(242,237,232,0.65)', fontWeight: 500, marginTop: '4px', display: 'block' }}>
                    {lbl}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {SHOTS.map(({ src, alt }) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/9',
                  overflow: 'hidden',
                  borderRadius: '4px',
                  border: '1px solid rgba(242,237,232,0.1)',
                }}
              >
                <Image src={src} alt={alt} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 50vw" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
