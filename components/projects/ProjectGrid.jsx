'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { PROJECTS, CATEGORIES } from '@/lib/projects';
import SectionLabel from '@/components/ui/SectionLabel';

export default function ProjectGrid() {
  const [activeCat, setActiveCat] = useState('All');

  const filtered =
    activeCat === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.tags.includes(activeCat));

  return (
    <section
      style={{
        background: '#151412',
        padding: 'clamp(56px, 8vh, 96px) clamp(16px, 4.5vw, 72px)',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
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
          <div>
            <SectionLabel number="02" label="Detailed Case Studies" color="var(--gold)" />
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.1rem, 4.4vw, 3.8rem)',
                fontWeight: 300,
                color: 'var(--off-white)',
                marginTop: '14px',
                lineHeight: 1.06,
                letterSpacing: '-0.02em',
              }}
            >
              Featured Project <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Dossiers.</em>
            </h2>
          </div>

          <div
            className="no-scrollbar"
            style={{
              display: 'flex',
              flexWrap: 'nowrap',
              overflowX: 'auto',
              WebkitOverflowScrolling: 'touch',
              gap: '8px',
              maxWidth: '100%',
              paddingBottom: '4px',
            }}
          >
            {CATEGORIES.map((cat) => {
              const isSel = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  aria-pressed={isSel}
                  data-cursor-expand
                  style={{
                    background: isSel ? 'var(--gold)' : 'transparent',
                    border: isSel ? '1px solid var(--gold)' : '1px solid rgba(242,237,232,0.18)',
                    color: isSel ? 'var(--charcoal)' : 'rgba(242,237,232,0.78)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.76rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '8px 18px',
                    borderRadius: '2px',
                    transition: 'all 0.25s ease',
                    fontWeight: isSel ? 600 : 400,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    minHeight: '42px',
                    cursor: 'pointer',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(20px, 2.8vw, 32px)',
          }}
        >
          <AnimatePresence>
            {filtered.map((proj, idx) => (
              <motion.div
                layout
                key={proj.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <Link
                  href={`/projects/${proj.slug}`}
                  style={{
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    background: '#1c1b18',
                    border: '1px solid rgba(242,237,232,0.09)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                  }}
                  data-cursor-expand
                >
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '16/10',
                      overflow: 'hidden',
                      background: 'var(--charcoal-light)',
                    }}
                  >
                    <Image
                      src={proj.cover}
                      alt={proj.coverAlt || proj.title}
                      fill
                      style={{ objectFit: 'cover' }}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    {proj.status && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '12px',
                          left: '12px',
                          background: 'rgba(20, 19, 17, 0.88)',
                          border: '1px solid rgba(245, 158, 11, 0.5)',
                          padding: '4px 10px',
                          borderRadius: '2px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          zIndex: 2,
                        }}
                      >
                        <span
                          style={{
                            width: '5px',
                            height: '5px',
                            borderRadius: '50%',
                            background: '#f59e0b',
                          }}
                        />
                        <span
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.68rem',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: '#f59e0b',
                            fontWeight: 600,
                          }}
                        >
                          {proj.status}
                        </span>
                      </div>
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
                          {proj.location}
                        </span>
                        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.74rem', color: 'rgba(242,237,232,0.58)' }}>
                          {proj.area}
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
                        {proj.title}
                      </h3>

                      <p
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.88rem',
                          color: 'rgba(242,237,232,0.7)',
                          lineHeight: 1.6,
                        }}
                      >
                        {proj.scope}
                      </p>
                    </div>

                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: '12px',
                        borderTop: '1px solid rgba(242,237,232,0.07)',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.76rem',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--gold)',
                      }}
                    >
                      <span>View {proj.images.length} Views &amp; Details</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
