'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';

const TESTIMONIALS = [
  {
    quote:
      'Clay and Bricks handled our 8-bedroom villa in Shree Vihar from the architectural elevation to the bespoke brass partitions and modular kitchen. Having a single turnkey team eliminated every coordination headache.',
    author: 'Er. S. Mohapatra',
    role: 'Homeowner · Luxury Villa, Shree Vihar',
    city: 'Bhubaneswar',
    rating: 5,
  },
  {
    quote:
      'The fluted timber feature wall and ambient lighting in our Laxmi Imperial apartment transformed the entire space into a five-star suite. The 3D render was executed down to the millimeter in real life.',
    author: 'Dr. Debasis Patnaik',
    role: 'Homeowner · Laxmi Imperial Apartment',
    city: 'Bhubaneswar',
    rating: 5,
  },
  {
    quote:
      'Their understanding of sacred space geometry for our Mandir and the modern master suite design exceeded our expectations. The material choices like teakwood and Statuario marble feel timeless.',
    author: 'Bibhu Prasad Jena',
    role: 'Homeowner · Patharagadia',
    city: 'Bhubaneswar',
    rating: 5,
  },
];

export default function ClientStories() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev > 0 ? prev - 1 : TESTIMONIALS.length - 1));
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev < TESTIMONIALS.length - 1 ? prev + 1 : 0));
  };

  const active = TESTIMONIALS[currentIdx];

  return (
    <section
      aria-label="Client testimonials from Bhubaneswar homeowners"
      style={{
        background: '#151412',
        padding: 'clamp(64px, 9vh, 100px) clamp(16px, 4.5vw, 72px)',
        borderTop: '1px solid rgba(242,237,232,0.06)',
      }}
    >
      <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
        <div style={{ marginBottom: 'clamp(28px, 4vh, 44px)' }}>
          <SectionLabel number="05" label="Bhubaneswar Client Stories" color="var(--gold)" />
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 4.2vw, 3.6rem)',
              fontWeight: 300,
              color: 'var(--off-white)',
              lineHeight: 1.1,
              marginTop: '14px',
              letterSpacing: '-0.02em',
            }}
          >
            Trusted by Homeowners Across{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>Bhubaneswar.</em>
          </h2>
        </div>

        <div
          style={{
            background: 'linear-gradient(135deg, rgba(35,34,31,0.95) 0%, rgba(24,23,21,0.98) 100%)',
            border: '1px solid rgba(184,151,90,0.22)',
            borderRadius: '8px',
            padding: 'clamp(24px, 4.5vw, 52px)',
            position: 'relative',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 'clamp(16px, 3vh, 24px)',
              right: 'clamp(16px, 3vw, 28px)',
              color: 'rgba(184,151,90,0.12)',
              pointerEvents: 'none',
            }}
          >
            <Quote className="w-10 h-10 sm:w-14 sm:h-14" strokeWidth={1} />
          </div>

          <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }} aria-label="5 out of 5 stars">
            {Array.from({ length: active.rating }).map((_, i) => (
              <Star key={i} size={15} fill="var(--gold)" color="var(--gold)" aria-hidden="true" />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <blockquote
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.3rem, 2.2vw, 1.95rem)',
                  fontWeight: 300,
                  lineHeight: 1.42,
                  color: 'var(--off-white)',
                  marginBottom: '28px',
                  letterSpacing: '-0.01em',
                  maxWidth: '920px',
                }}
              >
                &ldquo;{active.quote}&rdquo;
              </blockquote>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '16px',
                  borderTop: '1px solid rgba(242,237,232,0.1)',
                  paddingTop: '20px',
                }}
              >
                <div>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', fontWeight: 500, color: 'var(--gold)', marginBottom: '2px' }}>
                    {active.author}
                  </p>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.86rem', color: 'rgba(242,237,232,0.74)' }}>
                    {active.role} · {active.city}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      letterSpacing: '0.12em',
                      color: 'rgba(242,237,232,0.65)',
                      marginRight: '6px',
                    }}
                  >
                    0{currentIdx + 1} / 0{TESTIMONIALS.length}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous client testimonial"
                    data-cursor-expand
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(184,151,90,0.3)',
                      color: 'var(--off-white)',
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next client testimonial"
                    data-cursor-expand
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(184,151,90,0.3)',
                      color: 'var(--off-white)',
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
