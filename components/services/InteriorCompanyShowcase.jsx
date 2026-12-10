'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Maximize2,
  X,
  Phone,
  MapPin,
  ChevronDown,
  Check,
} from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';

const SPACES_SHOWCASE = [
  {
    id: 'living',
    name: 'Living Salons & Double-Height Duplex Lounges',
    tag: '01 / Living & Duplexes',
    desc: 'Double-height living volumes, sculptural staircases, acoustic coffered ceilings, Italian marble flooring, and bespoke gold PVD partitions.',
    image: '/projects/3bhk-laxmi-imperial/living-lounge.png',
    project: '3 BHK Laxmi Imperial, Bhubaneswar',
    location: 'Bhubaneswar',
    materials: ['Natural Oak & Teak Slats', 'Gold PVD Metal Screen', 'Calacatta Marble'],
    highlights: ['Double-height void & chandelier planning', 'CNC-milled ceiling ribs (±1mm)', 'Concealed 3000K cove lighting'],
  },
  {
    id: 'kitchen',
    name: 'Chef-Grade Modular Kitchens & Pantries',
    tag: '02 / Culinary Atelier',
    desc: 'Factory-built in 100% IS 710 BWP marine-grade plywood and German Blum/Hafele hardware with stain-resistant quartz waterfall counters.',
    image: '/projects/luxury-villa-shree-vihar/modular-kitchen.jpg',
    project: 'Luxury Villa, Shree Vihar',
    location: 'Shree Vihar, Bhubaneswar',
    materials: ['IS 710 Marine BWP Ply', 'Matte Sage Acrylic', 'Blum Soft-Close'],
    highlights: ['Moisture & termite resistant for Odisha climate', 'Concealed appliance garages', 'Tinted glass sensor vitrines'],
  },
  {
    id: 'dining',
    name: 'Formal Dining Suites & Fluted Feature Walls',
    tag: '03 / Dining Spaces',
    desc: 'Entertaining zones anchored by Italian Statuario dining tables, full-height fluted timber wall paneling, and backlit crockery showcases.',
    image: '/projects/3bhk-laxmi-imperial/dining-suite.png',
    project: '3 BHK Laxmi Imperial, Bhubaneswar',
    location: 'Bhubaneswar',
    materials: ['Fluted Acoustic Timber', 'White Statuario Stone', 'Warm LED Channels'],
    highlights: ['Full-height vertical wall cladding', 'Anti-stain sealed marble tabletops', 'Custom illuminated bar & crockery units'],
  },
  {
    id: 'mandir',
    name: 'Sacred Vastu Pooja Mandir Sanctums',
    tag: '04 / Spiritual Spaces',
    desc: 'Ishanya-aligned pooja rooms featuring carved teakwood jaali doors, backlit Sanskrit inscriptions, stepped marble altars, and brass bells.',
    image: '/projects/bibhu-babu-villa/mandir-sanctuary.jpg',
    project: "Bibhu Babu's Villa",
    location: 'Patharagadia, Bhubaneswar',
    materials: ['Statuario Marble Base', 'Handcrafted Brass Bells', 'Teakwood Jaali'],
    highlights: ['Strict Vastu orientation alignment', 'Laser-cut illuminated mantra wall', 'Concealed pooja drawer storage'],
  },
  {
    id: 'bedroom',
    name: 'Master Suites & Walk-In Wardrobes',
    tag: '05 / Private Bedrooms',
    desc: 'Restful sanctuaries with fluted media walls, chevron walnut floating consoles, automated drapery pockets, and smoked-glass walk-in closets.',
    image: '/projects/bibhu-babu-villa/master-bedroom.jpg',
    project: "Bibhu Babu's Villa",
    location: 'Patharagadia, Bhubaneswar',
    materials: ['Chevron Walnut Veneer', 'Smoked Oak Fluting', '2700K Sleep Lighting'],
    highlights: ['Floor-to-ceiling modular wardrobes', 'Concealed wire & vanity integration', 'Acoustic quiet detailing'],
  },
  {
    id: 'partitions',
    name: 'PVD Brass Screens & Powder Vanities',
    tag: '06 / Bespoke Details',
    desc: 'Tarnish-proof titanium PVD brass dividers with fluted glass and sculptural powder wash vanities that elevate everyday transitions.',
    image: '/projects/luxury-villa-shree-vihar/dining-partition.jpg',
    project: 'Luxury Villa, Shree Vihar',
    location: 'Shree Vihar, Bhubaneswar',
    materials: ['Titanium PVD Brass', '10mm Tempered Fluted Glass', 'Black Marquina Marble'],
    highlights: ['Light-permeable spatial zoning', 'Coastal humidity tarnish-proof PVD', 'Zero-maintenance precision anchors'],
  },
];

const COMPARISON_ROWS = [
  {
    feature: '3D Design Fidelity',
    clayAndBricks: '4K Raytraced Digital Twins matched millimeter-for-millimeter on site',
    aggregators: 'Generic 3D templates with variable site execution',
    carpenters: 'Rough hand sketches with high design compromise',
  },
  {
    feature: 'Manufacturing Precision',
    clayAndBricks: 'In-house German CNC factory joinery (±1mm tolerance)',
    aggregators: 'Outsourced to third-party vendor workshops',
    carpenters: 'Hand-sawed on site with dust, noise & uneven edge-banding',
  },
  {
    feature: 'Plywood & Hardware',
    clayAndBricks: '100% IS 710 Marine BWP Ply + genuine Blum / Hafele hardware',
    aggregators: 'Often commercial MR ply or particle board in base tiers',
    carpenters: 'Unverified local boards prone to swelling & borer damage',
  },
  {
    feature: 'Budget Certainty',
    clayAndBricks: 'Fixed itemized BOQ with 0% escalation guarantee',
    aggregators: 'Low initial quotes followed by mid-project add-on charges',
    carpenters: 'Running material bills & frequent budget overruns',
  },
  {
    feature: 'Warranty & Care',
    clayAndBricks: 'Written 10-Year Structural & Waterproofing Warranty',
    aggregators: 'Limited 1–5 year ticket-based warranty',
    carpenters: 'No written warranty after final payment',
  },
];

const COST_TIERS = [
  {
    name: 'Standard Luxury 2 BHK',
    price: '₹5.5L – ₹12.5L',
    rate: 'From ₹1,800 / sq ft · 60 Days',
    tag: 'Apartment Turnkey',
    inclusions: [
      'Modular kitchen with IS 710 BWP ply & acrylic shutters',
      'Master & guest bedroom floor-to-ceiling wardrobes',
      'Gypsum false ceiling with warm Philips LED coves',
      'Living room TV console with fluted paneling',
      'Royale luxury emulsion wall finishes & rewiring',
    ],
  },
  {
    name: 'Executive Luxury 3 BHK',
    price: '₹12.5L – ₹28L+',
    rate: '₹2,200 – ₹2,800 / sq ft · 75–90 Days',
    tag: 'Most Popular in Bhubaneswar',
    popular: true,
    inclusions: [
      'Chef modular kitchen with Blum soft-close & glass vitrines',
      'Fluted timber dining accent wall with cove backlighting',
      'Master walk-in closet with smoked glass shutters',
      'Vastu-compliant custom Mandir alcove with jaali door',
      'Designer ceilings, Italian marble dining & curated lights',
    ],
  },
  {
    name: 'Villa & Duplex Interiors',
    price: '₹28L – ₹75L+',
    rate: '₹2,800 – ₹4,500+ / sq ft · 120–150 Days',
    tag: 'Duplexes & Private Villas',
    inclusions: [
      'Full-floor Italian Statuario / Calacatta marble laying',
      'Double-height living room & custom staircase detailing',
      'Titanium PVD brass partitions & bespoke study millwork',
      'Dual wet & dry kitchens plus smart lighting automation',
      'Dedicated site engineer & interior architect supervision',
    ],
  },
];

const SERVICE_FAQS = [
  {
    q: 'What is included in your turnkey home and duplex interior packages in Bhubaneswar?',
    a: 'Every turnkey package covers laser measurement, Vastu-aligned 2D layouts, 4K 3D renders, fixed itemized BOQs, factory CNC modular kitchens and wardrobes (IS 710 BWP ply), false ceilings, electrical/lighting design, wall finishes, custom staircase or double-height treatments for duplexes, and white-glove installation.',
  },
  {
    q: 'Do you design double-height living rooms and staircases for duplex homes in Bhubaneswar?',
    a: 'Yes. We design both floors of duplex and villa homes simultaneously—including double-height living room wall cladding, statement chandelier engineering, floating steel/timber/glass staircases, and Vastu-compliant upper-level bedroom suites.',
  },
  {
    q: 'How is Clay and Bricks different from aggregator brands or local Bhubaneswar carpenters?',
    a: 'Unlike aggregators that subcontract execution or local carpenters who saw boards manually on your apartment floor, our in-house team designs in 3D, manufactures cabinetry in our facility on German CNC machines to ±1mm accuracy using IS 710 marine plywood, and backs execution with a written 10-year warranty.',
  },
  {
    q: 'Can you customize interior packages for 2 BHK or 3 BHK flats in Patia, Saheed Nagar, or Jayadev Vihar?',
    a: 'Yes. Every quote is tailored to your flat floor plan and lifestyle—whether you need modular kitchen and wardrobes only or a full turnkey flat transformation with marble, pooja mandir, and concealed lighting.',
  },
  {
    q: 'Can I visit an active project site or your Jharpada studio before signing?',
    a: 'Yes. You can visit our studio at Lane 1, Mahadev Nagar, Jharpada, Bhubaneswar to inspect plywood grades, Blum hardware, marble samples, and PVD brass finishes, or request a guided walkthrough of an active site in Bhubaneswar.',
  },
];

export default function InteriorCompanyShowcase() {
  const [activeLightboxImage, setActiveLightboxImage] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveLightboxImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div style={{ background: 'var(--charcoal)', color: 'var(--off-white)' }}>
      {/* Hero */}
      <section
        style={{
          position: 'relative',
          paddingTop: 'clamp(120px, 16vh, 180px)',
          paddingBottom: 'clamp(64px, 9vh, 100px)',
          paddingLeft: 'clamp(16px, 4.5vw, 72px)',
          paddingRight: 'clamp(16px, 4.5vw, 72px)',
          overflow: 'hidden',
          borderBottom: '1px solid rgba(242,237,232,0.08)',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
          <Image
            src="/hero-luxury-interior.jpg"
            alt="Luxury home and duplex interior design in Bhubaneswar by Clay and Bricks"
            fill
            loading="eager"
            fetchPriority="high"
            quality={85}
            sizes="100vw"
            style={{ objectFit: 'cover', opacity: 0.22 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(26,25,23,0.8) 0%, rgba(26,25,23,0.92) 70%, var(--charcoal) 100%)',
            }}
          />
        </div>

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '1240px', margin: '0 auto' }}>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.76rem',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              marginBottom: '18px',
            }}
          >
            Home, Flat, Villa &amp; Duplex Interiors · Bhubaneswar
          </p>

          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.4rem, 5.5vw, 4.9rem)',
              fontWeight: 300,
              color: 'var(--off-white)',
              lineHeight: 1.06,
              letterSpacing: '-0.025em',
              marginBottom: '22px',
              maxWidth: '920px',
            }}
          >
            Turnkey Home &amp; Duplex{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Interior Design</em>{' '}
            in Bhubaneswar.
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1rem, 1.35vw, 1.18rem)',
              color: 'rgba(242,237,232,0.82)',
              lineHeight: 1.68,
              maxWidth: '720px',
              marginBottom: '32px',
            }}
          >
            From 2/3 BHK apartments at Laxmi Imperial and Patia to multi-floor duplex villas in
            Shree Vihar and Patharagadia—delivered with 4K 3D digital twins, German CNC factory
            millwork, and a 10-year structural warranty.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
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
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '15px 28px',
                minHeight: '48px',
                textDecoration: 'none',
                borderRadius: '2px',
              }}
            >
              <span>Get Free Itemized Quote</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            <a
              href="tel:+918867355661"
              data-cursor-expand
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                background: 'rgba(242,237,232,0.06)',
                border: '1px solid rgba(242,237,232,0.25)',
                color: 'var(--off-white)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.88rem',
                fontWeight: 500,
                padding: '15px 24px',
                minHeight: '48px',
                textDecoration: 'none',
                borderRadius: '2px',
              }}
            >
              <Phone size={15} color="var(--gold)" aria-hidden="true" />
              <span>+91 88673 55661</span>
            </a>
          </div>
        </div>
      </section>

      {/* Room-by-Room & Duplex Capabilities */}
      <section
        style={{
          background: '#161513',
          padding: 'clamp(56px, 8vh, 96px) clamp(16px, 4.5vw, 72px)',
          borderBottom: '1px solid rgba(242,237,232,0.06)',
        }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div style={{ marginBottom: 'clamp(32px, 5vh, 48px)', maxWidth: '760px' }}>
            <SectionLabel number="01" label="Room-by-Room Scope" color="var(--gold)" />
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 4.2vw, 3.6rem)',
                fontWeight: 300,
                color: 'var(--off-white)',
                marginTop: '14px',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Spaces We Craft Across{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Apartments &amp; Duplexes.</em>
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '24px',
            }}
          >
            {SPACES_SHOWCASE.map((space) => (
              <div
                key={space.id}
                style={{
                  background: '#1c1b18',
                  border: '1px solid rgba(242,237,232,0.09)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveLightboxImage(space)}
                  aria-label={`Inspect ${space.name} details`}
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16/10',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    border: 'none',
                    padding: 0,
                    background: '#12110f',
                    display: 'block',
                  }}
                >
                  <Image
                    src={space.image}
                    alt={`${space.name} — ${space.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(22,21,19,0.88) 0%, rgba(22,21,19,0.15) 60%, transparent 100%)',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '14px',
                      left: '14px',
                      background: 'rgba(26,25,23,0.86)',
                      padding: '4px 10px',
                      borderRadius: '2px',
                      border: '1px solid rgba(184,151,90,0.35)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      color: 'var(--gold)',
                      letterSpacing: '0.12em',
                    }}
                  >
                    {space.tag}
                  </span>
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '14px',
                      right: '14px',
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'rgba(26,25,23,0.78)',
                      border: '1px solid rgba(184,151,90,0.35)',
                      color: 'var(--gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Maximize2 size={14} />
                  </span>
                </button>

                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.45rem',
                      fontWeight: 400,
                      color: 'var(--off-white)',
                      marginBottom: '10px',
                      lineHeight: 1.2,
                    }}
                  >
                    {space.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.88rem',
                      color: 'rgba(242,237,232,0.72)',
                      lineHeight: 1.62,
                      marginBottom: '18px',
                    }}
                  >
                    {space.desc}
                  </p>

                  <ul
                    style={{
                      listStyle: 'none',
                      marginTop: 'auto',
                      paddingTop: '14px',
                      borderTop: '1px solid rgba(242,237,232,0.07)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    {space.highlights.map((h) => (
                      <li
                        key={h}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.8rem',
                          color: 'rgba(242,237,232,0.84)',
                        }}
                      >
                        <Check size={14} color="var(--gold)" style={{ flexShrink: 0 }} aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2026 Cost & Package Guide */}
      <section
        id="packages"
        style={{
          background: 'var(--charcoal)',
          padding: 'clamp(56px, 8vh, 96px) clamp(16px, 4.5vw, 72px)',
          borderBottom: '1px solid rgba(242,237,232,0.06)',
        }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div style={{ marginBottom: 'clamp(32px, 5vh, 48px)', maxWidth: '760px' }}>
            <SectionLabel number="02" label="2026 Cost Guide" color="var(--gold)" />
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 4.2vw, 3.6rem)',
                fontWeight: 300,
                color: 'var(--off-white)',
                marginTop: '14px',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Bhubaneswar Interior Packages{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>&amp; Rates.</em>
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '24px',
              alignItems: 'stretch',
            }}
          >
            {COST_TIERS.map((tier) => (
              <div
                key={tier.name}
                style={{
                  background: tier.popular ? 'rgba(35,33,29,0.95)' : '#1c1b18',
                  border: tier.popular ? '1.5px solid var(--gold)' : '1px solid rgba(242,237,232,0.1)',
                  borderRadius: '4px',
                  padding: 'clamp(24px, 3.5vw, 36px)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                    marginBottom: '8px',
                  }}
                >
                  {tier.tag}
                </p>

                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.75rem',
                    fontWeight: 300,
                    color: 'var(--off-white)',
                    marginBottom: '12px',
                  }}
                >
                  {tier.name}
                </h3>

                <div style={{ marginBottom: '20px', paddingBottom: '18px', borderBottom: '1px solid rgba(242,237,232,0.08)' }}>
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.9rem, 2.8vw, 2.4rem)', fontWeight: 300, color: 'var(--gold)', lineHeight: 1.05 }}>
                    {tier.price}
                  </p>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.82rem', color: 'rgba(242,237,232,0.62)', marginTop: '6px' }}>
                    {tier.rate}
                  </p>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px', flexGrow: 1 }}>
                  {tier.inclusions.map((inc) => (
                    <li
                      key={inc}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.86rem',
                        color: 'rgba(242,237,232,0.85)',
                        lineHeight: 1.5,
                      }}
                    >
                      <CheckCircle2 size={15} color="var(--gold)" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  data-cursor-expand
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    background: tier.popular ? 'var(--gold)' : 'rgba(242,237,232,0.06)',
                    color: tier.popular ? 'var(--charcoal)' : 'var(--off-white)',
                    border: tier.popular ? 'none' : '1px solid rgba(242,237,232,0.2)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '13px 18px',
                    minHeight: '48px',
                    textDecoration: 'none',
                    borderRadius: '2px',
                  }}
                >
                  <span>Get Exact BOQ</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsive Comparison Matrix */}
      <section
        style={{
          background: '#161513',
          padding: 'clamp(56px, 8vh, 96px) clamp(16px, 4.5vw, 72px)',
          borderBottom: '1px solid rgba(242,237,232,0.06)',
        }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div style={{ marginBottom: 'clamp(28px, 4vh, 44px)', maxWidth: '760px' }}>
            <SectionLabel number="03" label="Studio vs Alternatives" color="var(--gold)" />
            <h2
              id="comparison-table-heading"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 4.2vw, 3.6rem)',
                fontWeight: 300,
                color: 'var(--off-white)',
                marginTop: '14px',
                lineHeight: 1.1,
              }}
            >
              Why Turnkey Studio Beats{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Aggregators &amp; Local Carpenters.</em>
            </h2>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="comparison-table-heading"
            className="comparison-table-wrapper"
          >
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#171613', borderBottom: '1px solid rgba(242,237,232,0.12)' }}>
                  <th scope="col" style={{ padding: '18px 20px', fontFamily: 'var(--font-sans)', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(242,237,232,0.65)', width: '20%' }}>
                    Standard
                  </th>
                  <th scope="col" style={{ padding: '18px 20px', fontFamily: 'var(--font-sans)', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--gold)', background: 'rgba(184,151,90,0.09)', borderLeft: '1px solid rgba(184,151,90,0.28)', borderRight: '1px solid rgba(184,151,90,0.28)', width: '32%' }}>
                    Clay &amp; Bricks Studio
                  </th>
                  <th scope="col" style={{ padding: '18px 20px', fontFamily: 'var(--font-sans)', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(242,237,232,0.65)', width: '24%' }}>
                    Aggregators
                  </th>
                  <th scope="col" style={{ padding: '18px 20px', fontFamily: 'var(--font-sans)', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(242,237,232,0.65)', width: '24%' }}>
                    Local Carpenters
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} style={{ borderBottom: '1px solid rgba(242,237,232,0.06)' }}>
                    <th scope="row" style={{ padding: '16px 20px', fontFamily: 'var(--font-sans)', fontSize: '0.88rem', fontWeight: 600, color: 'var(--off-white)' }}>
                      {row.feature}
                    </th>
                    <td style={{ padding: '16px 20px', fontFamily: 'var(--font-sans)', fontSize: '0.86rem', color: 'var(--off-white)', background: 'rgba(184,151,90,0.04)', borderLeft: '1px solid rgba(184,151,90,0.22)', borderRight: '1px solid rgba(184,151,90,0.22)', lineHeight: 1.55 }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <CheckCircle2 size={15} color="var(--gold)" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                        <span>{row.clayAndBricks}</span>
                      </div>
                    </td>
                    <td style={{ padding: '16px 20px', fontFamily: 'var(--font-sans)', fontSize: '0.84rem', color: 'rgba(242,237,232,0.68)', lineHeight: 1.55 }}>
                      {row.aggregators}
                    </td>
                    <td style={{ padding: '16px 20px', fontFamily: 'var(--font-sans)', fontSize: '0.84rem', color: 'rgba(242,237,232,0.68)', lineHeight: 1.55 }}>
                      {row.carpenters}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Residential & Duplex FAQs */}
      <section
        aria-labelledby="interior-service-faq"
        style={{
          background: 'var(--charcoal)',
          padding: 'clamp(56px, 8vh, 96px) clamp(16px, 4.5vw, 72px)',
        }}
      >
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <SectionLabel number="04" label="Service FAQ" color="var(--gold)" />
          <h2
            id="interior-service-faq"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.9rem, 3.8vw, 3rem)',
              fontWeight: 300,
              color: 'var(--off-white)',
              marginTop: '14px',
              marginBottom: 'clamp(28px, 4vh, 42px)',
              lineHeight: 1.15,
            }}
          >
            Home &amp; Duplex Interior Questions
          </h2>

          <div className="faq-accordion">
            {SERVICE_FAQS.map((faq, i) => (
              <details key={faq.q} open={i === 0}>
                <summary>
                  <span>{faq.q}</span>
                  <span className="faq-chevron" aria-hidden="true">
                    <ChevronDown size={15} />
                  </span>
                </summary>
                <div style={{ paddingBottom: '20px', paddingRight: '32px' }}>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.94rem', color: 'rgba(242,237,232,0.78)', lineHeight: 1.72 }}>
                    {faq.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Space Lightbox Dialog */}
      <AnimatePresence>
        {activeLightboxImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxImage.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLightboxImage(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99999,
              background: 'rgba(15,14,12,0.92)',
              backdropFilter: 'blur(14px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(16px, 3vw, 40px)',
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '1060px',
                background: '#1b1a17',
                border: '1px solid rgba(184,151,90,0.32)',
                borderRadius: '6px',
                overflow: 'hidden',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                maxHeight: '90vh',
                overflowY: 'auto',
              }}
            >
              <button
                type="button"
                onClick={() => setActiveLightboxImage(null)}
                aria-label="Close detail view"
                style={{
                  position: 'absolute',
                  top: '14px',
                  right: '14px',
                  zIndex: 10,
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(26,25,23,0.88)',
                  border: '1px solid rgba(242,237,232,0.22)',
                  color: 'var(--off-white)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} aria-hidden="true" />
              </button>

              <div style={{ position: 'relative', minHeight: 'clamp(280px, 45vh, 480px)', background: '#0e0d0c' }}>
                <Image
                  src={activeLightboxImage.image}
                  alt={activeLightboxImage.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>

              <div style={{ padding: 'clamp(24px, 4vw, 40px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px' }}>
                <div>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: '8px' }}>
                    {activeLightboxImage.tag}
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 300, color: 'var(--off-white)', lineHeight: 1.2, marginBottom: '8px' }}>
                    {activeLightboxImage.name}
                  </h3>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.84rem', color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
                    <MapPin size={14} aria-hidden="true" />
                    {activeLightboxImage.project}
                  </p>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'rgba(242,237,232,0.78)', lineHeight: 1.65, marginBottom: '20px' }}>
                    {activeLightboxImage.desc}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {activeLightboxImage.materials.map((m) => (
                      <span
                        key={m}
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.75rem',
                          color: 'var(--off-white)',
                          background: 'rgba(242,237,232,0.06)',
                          border: '1px solid rgba(242,237,232,0.12)',
                          padding: '4px 10px',
                          borderRadius: '2px',
                        }}
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href="/contact"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    background: 'var(--gold)',
                    color: 'var(--charcoal)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '13px 22px',
                    minHeight: '48px',
                    textDecoration: 'none',
                    borderRadius: '2px',
                  }}
                >
                  <span>Request This Design</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
