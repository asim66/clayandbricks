'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { PROJECTS } from '@/lib/projects';
import SectionLabel from '@/components/ui/SectionLabel';

export default function FeaturedProjects() {
  return (
    <section
      id="selected-works"
      style={{
        background: '#151412',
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
            gap: '20px',
            marginBottom: 'clamp(36px, 5vh, 56px)',
          }}
        >
          <div>
            <SectionLabel number="01" label="Bhubaneswar Portfolio" color="var(--gold)" />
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
              Real Homes Crafted Across{' '}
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
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              textDecoration: 'none',
              borderBottom: '1px solid rgba(184,151,90,0.45)',
              paddingBottom: '4px',
            }}
          >
            <span>View Full Portfolio</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(20px, 2.5vw, 28px)',
          }}
        >
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px' }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
            >
              <Link
                href={`/projects/${project.slug}`}
                data-cursor-expand
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  background: '#1c1b18',
                  border: '1px solid rgba(242,237,232,0.09)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  textDecoration: 'none',
                }}
              >
                <div style={{ position: 'relative', width: '100%', aspectRatio: '16/10', background: '#12110f' }}>
                  <Image
                    src={project.cover}
                    alt={project.coverAlt || `${project.title} in ${project.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                  {project.status && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: 'rgba(20,19,17,0.88)',
                        border: '1px solid rgba(245,158,11,0.45)',
                        color: '#f59e0b',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        padding: '4px 10px',
                        borderRadius: '2px',
                      }}
                    >
                      {project.status}
                    </span>
                  )}
                </div>

                <div
                  style={{
                    padding: 'clamp(18px, 2.5vw, 26px)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    flexGrow: 1,
                    gap: '14px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        marginBottom: '8px',
                      }}
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: 'var(--gold)',
                        }}
                      >
                        <MapPin size={12} aria-hidden="true" />
                        {project.location}
                      </span>
                      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.74rem', color: 'rgba(242,237,232,0.58)' }}>
                        {project.area}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1.4rem, 2.1vw, 1.75rem)',
                        fontWeight: 400,
                        color: 'var(--off-white)',
                        lineHeight: 1.2,
                        marginBottom: '8px',
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.88rem',
                        color: 'rgba(242,237,232,0.7)',
                        lineHeight: 1.6,
                      }}
                    >
                      {project.scope}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                      paddingTop: '12px',
                      borderTop: '1px solid rgba(242,237,232,0.07)',
                    }}
                  >
                    <span>Explore Case Study</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
