'use client';

import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';

export default function LocationMap() {
  return (
    <div style={{ background: 'var(--charcoal-light)', padding: 'clamp(24px, 4.5vw, 48px)', borderRadius: '4px', border: '1px solid rgba(242,237,232,0.08)' }}>
      <SectionLabel number="02" label="Studio Location" color="var(--gold)" />

      <h2
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)',
          fontWeight: 300,
          color: 'var(--off-white)',
          margin: '16px 0 22px',
          letterSpacing: '-0.01em',
        }}
      >
        Jharpada Studio, Bhubaneswar
      </h2>

      {/* Google Map Embed for Jharpada Studio */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16/10',
          background: 'var(--charcoal)',
          border: '1px solid rgba(242,237,232,0.1)',
          borderRadius: '2px',
          marginBottom: '26px',
          overflow: 'hidden',
        }}
      >
        <iframe
          title="Clay and Bricks Studio Location — Jharpada, Bhubaneswar"
          src="https://maps.google.com/maps?q=20.2783,85.8643+(Clay%20and%20Bricks%20Jharpada%20Bhubaneswar)&z=15&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ width: '100%', height: '100%', border: 0 }}
        />
      </div>

      {/* Studio NAP Info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
          <MapPin size={18} style={{ color: 'var(--terracotta)', flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
          <address style={{ fontStyle: 'normal', fontFamily: 'var(--font-sans)', fontSize: '0.92rem', color: 'rgba(242,237,232,0.86)', lineHeight: 1.6 }}>
            Plot No. 400/3226/6837, Lane 1, Mahadev Nagar<br />
            Jharpada, Bhubaneswar, Odisha — 751006, India
          </address>
        </div>

        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <Phone size={18} style={{ color: 'var(--gold)', flexShrink: 0 }} aria-hidden="true" />
          <a
            href="tel:+918867355661"
            data-cursor-expand
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.94rem',
              fontWeight: 500,
              color: 'rgba(242,237,232,0.88)',
              textDecoration: 'none',
            }}
          >
            +91 88673 55661
          </a>
        </div>

        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <Mail size={18} style={{ color: 'var(--gold)', flexShrink: 0 }} aria-hidden="true" />
          <a
            href="mailto:hi.clayandbricks@gmail.com"
            data-cursor-expand
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.94rem',
              fontWeight: 500,
              color: 'rgba(242,237,232,0.88)',
              textDecoration: 'none',
            }}
          >
            hi.clayandbricks@gmail.com
          </a>
        </div>

        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <Clock size={18} style={{ color: 'rgba(242,237,232,0.55)', flexShrink: 0 }} aria-hidden="true" />
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: 'rgba(242,237,232,0.7)' }}>
            Mon – Sat: 10:00 AM – 7:30 PM (By Appointment)
          </p>
        </div>

        <a
          href="https://share.google/WEiFrgyIf4abzrGw2"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-expand
          style={{
            marginTop: '8px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            border: '1px solid rgba(184,151,90,0.45)',
            background: 'rgba(184,151,90,0.1)',
            color: 'var(--gold)',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.82rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            padding: '13px 20px',
            minHeight: '48px',
            textDecoration: 'none',
            borderRadius: '2px',
          }}
        >
          <span>Open in Google Maps</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
