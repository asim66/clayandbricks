'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Phone, ChevronDown } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export default function ServicePageLayout({
  title,
  subtitle,
  heroTagline,
  description,
  longDescription,
  benefits,
  process,
  faqs,
  schemaData,
}) {
  return (
    <>
      {schemaData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData).replace(/</g, '\\u003c') }}
        />
      )}

      {/* Hero */}
      <section
        style={{
          background: 'var(--charcoal)',
          paddingTop: 'clamp(120px, 16vh, 180px)',
          paddingBottom: 'clamp(56px, 8vh, 96px)',
          paddingLeft: 'clamp(16px, 4.5vw, 72px)',
          paddingRight: 'clamp(16px, 4.5vw, 72px)',
          borderBottom: '1px solid rgba(242,237,232,0.08)',
        }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial={false} animate="visible" style={{ maxWidth: '880px' }}>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.72rem, 1vw, 0.82rem)',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: '18px',
              }}
            >
              {heroTagline || 'Clay & Bricks — Bhubaneswar'}
            </p>
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
                fontWeight: 300,
                color: 'var(--off-white)',
                lineHeight: 1.06,
                letterSpacing: '-0.025em',
                marginBottom: '24px',
              }}
            >
              {title}
            </h1>
            {subtitle && (
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(1rem, 1.35vw, 1.18rem)',
                  fontWeight: 400,
                  color: 'rgba(242,237,232,0.76)',
                  lineHeight: 1.68,
                  maxWidth: '720px',
                }}
              >
                {subtitle}
              </p>
            )}
            <div style={{ display: 'flex', gap: '14px', marginTop: '32px', flexWrap: 'wrap' }}>
              <Link
                href="/contact"
                data-cursor-expand
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'var(--gold)',
                  color: 'var(--charcoal)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  padding: '14px 26px',
                  minHeight: '48px',
                  textDecoration: 'none',
                  borderRadius: '2px',
                }}
              >
                <span>Book Free Consultation</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a
                href="tel:+918867355661"
                data-cursor-expand
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  border: '1px solid rgba(242,237,232,0.28)',
                  color: 'var(--off-white)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.88rem',
                  fontWeight: 500,
                  padding: '14px 24px',
                  minHeight: '48px',
                  textDecoration: 'none',
                  borderRadius: '2px',
                }}
              >
                <Phone size={15} color="var(--gold)" aria-hidden="true" />
                <span>+91 88673 55661</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview & Benefits */}
      <section
        style={{
          background: 'var(--charcoal)',
          padding: 'clamp(56px, 8vh, 96px) clamp(16px, 4.5vw, 72px)',
        }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: 'clamp(36px, 5vw, 72px)',
              alignItems: 'start',
            }}
          >
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                  fontWeight: 300,
                  color: 'var(--off-white)',
                  lineHeight: 1.18,
                  marginBottom: '22px',
                }}
              >
                {description}
              </h2>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(0.95rem, 1.15vw, 1.04rem)',
                  fontWeight: 400,
                  color: 'rgba(242,237,232,0.78)',
                  lineHeight: 1.75,
                }}
                dangerouslySetInnerHTML={{ __html: longDescription }}
              />
            </motion.div>

            {benefits?.length > 0 && (
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                style={{
                  background: '#1c1b18',
                  border: '1px solid rgba(184,151,90,0.2)',
                  borderRadius: '4px',
                  padding: 'clamp(24px, 3.5vw, 38px)',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                    marginBottom: '20px',
                  }}
                >
                  Included Standards
                </p>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {benefits.map((b, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <CheckCircle size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.92rem',
                          color: 'rgba(242,237,232,0.84)',
                          lineHeight: 1.55,
                        }}
                      >
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Process */}
      {process?.length > 0 && (
        <section
          style={{
            background: '#161513',
            padding: 'clamp(56px, 8vh, 96px) clamp(16px, 4.5vw, 72px)',
            borderTop: '1px solid rgba(242,237,232,0.06)',
          }}
        >
          <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.74rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: '12px',
              }}
            >
              Delivery Workflow
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.8rem, 3.4vw, 2.8rem)',
                fontWeight: 300,
                color: 'var(--off-white)',
                marginBottom: 'clamp(28px, 4vh, 44px)',
                lineHeight: 1.15,
              }}
            >
              How We Execute in Bhubaneswar
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                gap: '16px',
              }}
            >
              {process.map((step, i) => (
                <div
                  key={i}
                  style={{
                    background: '#1c1b18',
                    border: '1px solid rgba(242,237,232,0.08)',
                    borderRadius: '4px',
                    padding: 'clamp(20px, 3vw, 28px)',
                  }}
                >
                  <p
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '2.2rem',
                      fontWeight: 300,
                      color: 'rgba(184,151,90,0.45)',
                      lineHeight: 1,
                      marginBottom: '14px',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1rem',
                      fontWeight: 600,
                      color: 'var(--off-white)',
                      marginBottom: '8px',
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.88rem',
                      color: 'rgba(242,237,232,0.68)',
                      lineHeight: 1.62,
                    }}
                  >
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs?.length > 0 && <ServiceFAQ faqs={faqs} />}
    </>
  );
}

function ServiceFAQ({ faqs }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <section
      aria-labelledby="service-faq-heading"
      style={{
        background: 'var(--charcoal)',
        padding: 'clamp(56px, 8vh, 96px) clamp(16px, 4.5vw, 72px)',
        borderTop: '1px solid rgba(242,237,232,0.06)',
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.74rem',
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '12px',
          }}
        >
          Common Questions
        </p>
        <h2
          id="service-faq-heading"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.8rem, 3.4vw, 2.8rem)',
            fontWeight: 300,
            color: 'var(--off-white)',
            marginBottom: 'clamp(28px, 4vh, 42px)',
            lineHeight: 1.15,
          }}
        >
          Frequently Asked Questions
        </h2>
        <div className="faq-accordion">
          {faqs.map((faq, i) => (
            <details key={i} open={i === 0}>
              <summary>
                <span>{faq.q}</span>
                <span className="faq-chevron" aria-hidden="true">
                  <ChevronDown size={15} />
                </span>
              </summary>
              <div style={{ paddingBottom: '20px', paddingRight: '32px' }}>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.94rem',
                    color: 'rgba(242,237,232,0.78)',
                    lineHeight: 1.72,
                  }}
                >
                  {faq.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
