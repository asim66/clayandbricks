'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Phone, Mail, MapPin, Sparkles } from 'lucide-react';
import BrandLogo from '@/components/ui/BrandLogo';

const NAV_ITEMS = [
  { index: '01', label: 'Home',     href: '/',         tag: 'Bhubaneswar Studio' },
  { index: '02', label: 'Services', href: '/services', tag: 'Interiors, Kitchens & Architecture' },
  { index: '03', label: 'Projects', href: '/projects', tag: 'Bhubaneswar Portfolio' },
  { index: '04', label: 'Studio',   href: '/studio',   tag: 'Craft, Process & Story' },
  { index: '05', label: 'Contact',  href: '/contact',  tag: 'Book Free Consultation' },
];

const overlayVariants = {
  closed: { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
  open:   { clipPath: 'inset(0 0 0% 0)',   transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
};

const navItemVariants = {
  closed: (i) => ({ y: 24, opacity: 0, transition: { duration: 0.25, delay: i * 0.02 } }),
  open:   (i) => ({ y: 0,  opacity: 1, transition: { duration: 0.45, ease: [0.33, 1, 0.68, 1], delay: 0.06 + i * 0.04 } }),
};

export default function NavOverlay({ isOpen, onClose }) {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="site-nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          key="nav-overlay"
          variants={overlayVariants}
          initial="closed"
          animate="open"
          exit="closed"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            background: 'var(--charcoal)',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            WebkitOverflowScrolling: 'touch',
            paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 24px)',
          }}
        >
          {/* Top Bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 'clamp(12px, 2vh, 20px) clamp(16px, 4.5vw, 72px)',
              borderBottom: '1px solid rgba(242,237,232,0.06)',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <BrandLogo size={36} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(0.88rem, 1.4vw, 0.98rem)',
                    fontWeight: 400,
                    letterSpacing: '0.06em',
                    color: 'var(--off-white)',
                    lineHeight: 1,
                  }}
                >
                  Clay and Bricks
                </span>
                <span
                  className="hidden sm:block"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.62rem',
                    fontWeight: 500,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                    lineHeight: 1.2,
                    marginTop: '2px',
                  }}
                >
                  Bhubaneswar Interior Studio
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              data-cursor-expand
              aria-label="Close navigation menu"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '3px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--off-white)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '8px 14px',
                minHeight: '44px',
                transition: 'all 0.25s ease',
              }}
            >
              <span>Close</span>
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          {/* Main Content */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(20px, 3vh, 40px) clamp(16px, 4.5vw, 72px)',
            }}
          >
            <div
              style={{
                width: '100%',
                maxWidth: '1200px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                gap: 'clamp(28px, 4vw, 80px)',
                alignItems: 'center',
              }}
            >
              <nav aria-label="Menu links" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {NAV_ITEMS.map((item, i) => {
                  const isActive =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);

                  return (
                    <motion.div
                      key={item.href}
                      custom={i}
                      variants={navItemVariants}
                      initial="closed"
                      animate="open"
                      exit="closed"
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={isActive ? 'page' : undefined}
                        data-cursor-expand
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          textDecoration: 'none',
                          padding: 'clamp(12px, 1.8vh, 18px) 0',
                          borderBottom: isActive
                            ? '1px solid var(--gold)'
                            : '1px solid rgba(242,237,232,0.08)',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(12px, 2vw, 24px)' }}>
                          <span
                            style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.72rem',
                              letterSpacing: '0.2em',
                              color: isActive ? 'var(--gold)' : 'rgba(242,237,232,0.6)',
                              fontWeight: 600,
                              minWidth: '24px',
                            }}
                          >
                            {item.index}
                          </span>
                          <span
                            style={{
                              fontFamily: 'var(--font-serif)',
                              fontSize: 'clamp(1.6rem, 3.4vw, 3rem)',
                              fontWeight: 300,
                              lineHeight: 1.08,
                              letterSpacing: '-0.02em',
                              color: isActive ? 'var(--gold)' : 'var(--off-white)',
                            }}
                          >
                            {item.label}
                          </span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span
                            style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.72rem',
                              letterSpacing: '0.12em',
                              textTransform: 'uppercase',
                              color: 'rgba(242,237,232,0.58)',
                            }}
                            className="hidden md:inline"
                          >
                            {item.tag}
                          </span>
                          <ArrowUpRight
                            size={16}
                            strokeWidth={1.5}
                            aria-hidden="true"
                            style={{ color: isActive ? 'var(--gold)' : 'rgba(184,151,90,0.45)' }}
                          />
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Studio Info Card */}
              <motion.div
                custom={4}
                variants={navItemVariants}
                initial="closed"
                animate="open"
                exit="closed"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(184,151,90,0.2)',
                  borderRadius: '6px',
                  padding: 'clamp(20px, 3vh, 32px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                      marginBottom: '6px',
                    }}
                  >
                    <Sparkles size={12} aria-hidden="true" />
                    <span>Visit Our Bhubaneswar Studio</span>
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(1.3rem, 2vw, 1.65rem)',
                      fontWeight: 300,
                      color: 'var(--off-white)',
                      lineHeight: 1.2,
                    }}
                  >
                    Plan Your Home Interior in Bhubaneswar
                  </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'rgba(242,237,232,0.85)' }}>
                    <MapPin size={15} color="var(--gold)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.86rem', lineHeight: 1.55 }}>
                      Lane 1, Mahadev Nagar, Jharpada, Bhubaneswar 751006
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(242,237,232,0.85)' }}>
                    <Phone size={15} color="var(--gold)" aria-hidden="true" />
                    <a
                      href="tel:+918867355661"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.86rem',
                        color: 'inherit',
                        textDecoration: 'none',
                      }}
                    >
                      +91 88673 55661
                    </a>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(242,237,232,0.85)' }}>
                    <Mail size={15} color="var(--gold)" aria-hidden="true" />
                    <a
                      href="mailto:hi.clayandbricks@gmail.com"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.86rem',
                        color: 'inherit',
                        textDecoration: 'none',
                      }}
                    >
                      hi.clayandbricks@gmail.com
                    </a>
                  </div>
                </div>

                <Link
                  href="/contact"
                  onClick={onClose}
                  data-cursor-expand
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    background: 'var(--gold)',
                    color: 'var(--charcoal)',
                    padding: '13px 22px',
                    minHeight: '48px',
                    borderRadius: '3px',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.76rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                  }}
                >
                  <span>Book Free Consultation</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div
            style={{
              padding: 'clamp(12px, 2vh, 20px) clamp(16px, 4.5vw, 72px)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: '1px solid rgba(242,237,232,0.06)',
              flexShrink: 0,
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.74rem',
                letterSpacing: '0.12em',
                color: 'rgba(242,237,232,0.55)',
                textTransform: 'uppercase',
              }}
            >
              Clay &amp; Bricks · Interior Design &amp; Turnkey Living · Bhubaneswar
            </p>
            <div style={{ display: 'flex', gap: '20px' }}>
              {[
                { name: 'Instagram', href: 'https://www.instagram.com/clayandbricks_/' },
                { name: 'LinkedIn', href: 'https://www.linkedin.com/company/clayandbricks' },
                { name: 'WhatsApp', href: 'https://wa.me/918867355661' },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.74rem',
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'rgba(242,237,232,0.68)',
                    textDecoration: 'none',
                  }}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
