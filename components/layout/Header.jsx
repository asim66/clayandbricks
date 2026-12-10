'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import NavOverlay from './NavOverlay';
import BrandLogo from '@/components/ui/BrandLogo';

const DESKTOP_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Studio', href: '/studio' },
];

function MagneticLogo() {
  const logoRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 250, damping: 20, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 250, damping: 20, mass: 0.5 });
  const STRENGTH = 0.28;

  const onMove = (e) => {
    const r = logoRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - (r.left + r.width / 2)) * STRENGTH);
    my.set((e.clientY - (r.top + r.height / 2)) * STRENGTH);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <Link href="/" style={{ textDecoration: 'none' }} data-cursor-expand aria-label="Clay and Bricks Home">
      <motion.div
        ref={logoRef}
        style={{ x: sx, y: sy, display: 'flex', alignItems: 'center', gap: 'clamp(8px, 1.4vw, 12px)' }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <BrandLogo />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.02rem, 1.7vw, 1.2rem)',
              fontWeight: 500,
              letterSpacing: '0.05em',
              color: 'var(--off-white)',
              lineHeight: 1.1,
              whiteSpace: 'nowrap',
            }}
          >
            Clay and Bricks
          </span>
          <span
            className="hidden sm:block"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.56rem, 0.85vw, 0.66rem)',
              fontWeight: 500,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
            }}
          >
            Bhubaneswar Interior Studio
          </span>
        </div>
      </motion.div>
    </Link>
  );
}

export default function Header() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuHover, setMenuHover] = useState(false);
  const pathname = usePathname();
  const closeNav = useCallback(() => setNavOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [navOpen]);

  const isTransparentRoute = pathname === '/';

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          padding: 'clamp(10px, 1.8vh, 16px) clamp(16px, 4.5vw, 72px)',
          background: scrolled || !isTransparentRoute ? 'rgba(26, 25, 23, 0.92)' : 'transparent',
          backdropFilter: scrolled || !isTransparentRoute ? 'blur(16px)' : 'none',
          borderBottom:
            scrolled || !isTransparentRoute
              ? '1px solid rgba(242,237,232,0.06)'
              : '1px solid transparent',
          transition: 'background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
        }}
      >
        <MagneticLogo />

        {/* Clean Single-Row Navigation */}
        <nav aria-label="Primary" style={{ display: 'flex', alignItems: 'center', gap: 'clamp(14px, 2.2vw, 28px)' }}>
          <div className="hidden lg:flex items-center gap-7">
            {DESKTOP_LINKS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  data-cursor-expand
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.76rem',
                    fontWeight: isActive ? 600 : 500,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: isActive ? 'var(--gold)' : 'rgba(242,237,232,0.82)',
                    textDecoration: 'none',
                    padding: '6px 2px',
                    borderBottom: isActive ? '1.5px solid var(--gold)' : '1.5px solid transparent',
                    transition: 'color 0.25s ease, border-color 0.25s ease',
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <Link
            href="/contact"
            aria-current={pathname === '/contact' ? 'page' : undefined}
            data-cursor-expand
            className="hidden min-[480px]:inline-flex"
            style={{
              textDecoration: 'none',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              minHeight: '40px',
              borderRadius: '2px',
              border: '1px solid rgba(184,151,90,0.45)',
              background: pathname === '/contact' ? 'var(--gold)' : 'rgba(184,151,90,0.12)',
              color: pathname === '/contact' ? 'var(--charcoal)' : 'var(--gold)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              transition: 'all 0.25s ease',
            }}
          >
            <span>Book Consultation</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setNavOpen(true)}
            onMouseEnter={() => setMenuHover(true)}
            onMouseLeave={() => setMenuHover(false)}
            data-cursor-expand
            aria-label="Open navigation menu"
            aria-expanded={navOpen}
            aria-controls="site-nav-overlay"
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 4px',
              minHeight: '44px',
              minWidth: '44px',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '22px' }} aria-hidden="true">
              <motion.span
                style={{ display: 'block', height: '1px', background: 'var(--off-white)', transformOrigin: 'left' }}
                animate={{ scaleX: menuHover ? 0.65 : 1 }}
                transition={{ duration: 0.25 }}
              />
              <motion.span
                style={{ display: 'block', height: '1px', background: 'var(--off-white)', transformOrigin: 'left' }}
                animate={{ scaleX: menuHover ? 1 : 0.65 }}
                transition={{ duration: 0.25 }}
              />
            </div>
            <span
              className="lg:hidden"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.76rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: menuHover ? 'var(--gold)' : 'rgba(242,237,232,0.88)',
                transition: 'color 0.25s ease',
              }}
            >
              Menu
            </span>
          </button>
        </nav>
      </header>

      <NavOverlay isOpen={navOpen} onClose={closeNav} />
    </>
  );
}
