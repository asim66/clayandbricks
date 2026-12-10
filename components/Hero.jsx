'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, ShieldCheck, Layers, Compass, Award } from 'lucide-react';

const PERSPECTIVES = [
  {
    id: 'interior',
    subtitle: 'Living Suites & Fluted Woodwork',
    image: '/hero-luxury-interior.jpg',
    alt: 'Luxury villa living room interior design in Shree Vihar, Bhubaneswar by Clay and Bricks',
  },
  {
    id: 'exterior',
    subtitle: 'Villa Architecture & Laterite Stone',
    image: '/hero-luxury-facade.jpg',
    alt: 'Contemporary private villa exterior architecture in Patia, Bhubaneswar by Clay and Bricks',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      delay: i * 0.1,
    },
  }),
};

function MagneticCTA({ children, href, primary = true }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.5 });
  const springY = useSpring(my, { stiffness: 220, damping: 18, mass: 0.5 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - (rect.left + rect.width / 2)) * 0.28);
    my.set((e.clientY - (rect.top + rect.height / 2)) * 0.28);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      data-cursor-expand
      className="inline-block w-full sm:w-auto"
    >
      <Link
        href={href}
        className="group relative inline-flex items-center justify-center gap-3 overflow-hidden transition-all duration-300 w-full sm:w-auto text-center"
        style={{
          padding: primary
            ? 'clamp(13px, 1.8vh, 17px) clamp(20px, 3vw, 34px)'
            : 'clamp(12px, 1.6vh, 16px) clamp(18px, 2.8vw, 28px)',
          minHeight: '48px',
          background: primary ? 'var(--gold)' : 'rgba(26, 25, 23, 0.78)',
          backdropFilter: primary ? 'none' : 'blur(14px)',
          border: primary ? '1px solid var(--gold)' : '1px solid rgba(242, 237, 232, 0.28)',
          color: primary ? 'var(--charcoal)' : 'var(--off-white)',
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(0.76rem, 1.05vw, 0.84rem)',
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          textDecoration: 'none',
          borderRadius: '2px',
          boxShadow: primary
            ? '0 12px 32px -8px rgba(184, 151, 90, 0.42)'
            : '0 8px 24px -6px rgba(0, 0, 0, 0.45)',
        }}
      >
        <span className="relative z-10">{children}</span>
        <motion.span
          className="relative z-10 shrink-0"
          animate={{ x: hovered ? 3 : 0, y: hovered ? -2 : 0 }}
          transition={{ duration: 0.2 }}
          aria-hidden="true"
        >
          <ArrowUpRight size={16} strokeWidth={primary ? 2.3 : 1.8} />
        </motion.span>
      </Link>
    </motion.div>
  );
}

export default function Hero() {
  const [activeTab, setActiveTab] = useState('interior');
  const currentView = PERSPECTIVES.find((p) => p.id === activeTab) || PERSPECTIVES[0];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev === 'interior' ? 'exterior' : 'interior'));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      aria-label="Clay and Bricks Bhubaneswar Interior Design Studio"
      className="noise-overlay relative w-full overflow-hidden flex flex-col justify-between"
      style={{
        minHeight: '94dvh',
        backgroundColor: 'var(--charcoal)',
        paddingTop: 'clamp(112px, 14vh, 155px)',
        paddingBottom: 'clamp(28px, 4vh, 44px)',
      }}
    >
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={currentView.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.0, ease: [0.25, 1, 0.35, 1] },
              scale: { duration: 8, ease: 'easeOut' },
            }}
          >
            <Image
              src={currentView.image}
              alt={currentView.alt}
              fill
              loading="eager"
              fetchPriority="high"
              quality={85}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,19,17,0.84) 0%, rgba(20,19,17,0.62) 38%, rgba(20,19,17,0.92) 86%, rgba(20,19,17,0.98) 100%)',
          }}
        />
      </div>

      {/* Main Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1360px',
          margin: '0 auto',
          padding: '0 clamp(16px, 4.5vw, 72px)',
        }}
        className="flex-1 flex flex-col justify-center my-auto"
      >
        <div className="max-w-4xl flex flex-col items-start">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial={false}
            animate="visible"
            className="flex items-center gap-3 mb-5 flex-wrap"
          >
            <span className="w-6 sm:w-8 h-px bg-[var(--gold)]" aria-hidden="true" />
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.68rem, 1vw, 0.78rem)',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--gold-light)',
                fontWeight: 600,
              }}
            >
              Interior Designers &amp; Architects · Bhubaneswar · Estd. 2010
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial={false}
            animate="visible"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.25rem, 5.8vw, 6rem)',
              fontWeight: 300,
              lineHeight: 1.04,
              letterSpacing: '-0.025em',
              color: 'var(--off-white)',
              marginBottom: 'clamp(16px, 2.4vw, 28px)',
            }}
          >
            Luxury Interior Design{' '}
            <span className="block font-light italic text-[var(--gold)]">
              in Bhubaneswar.
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial={false}
            animate="visible"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.95rem, 1.28vw, 1.18rem)',
              lineHeight: 1.68,
              color: 'rgba(242, 237, 232, 0.88)',
              maxWidth: '660px',
              marginBottom: 'clamp(28px, 3.8vw, 44px)',
              fontWeight: 400,
            }}
          >
            Turnkey home interiors, German CNC modular kitchens, and architectural design for flats, duplexes, and villas across Patia, Saheed Nagar, Jayadev Vihar, Nayapalli, and Shree Vihar.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial={false}
            animate="visible"
            className="flex flex-wrap items-center justify-between gap-5 w-full"
          >
            <div className="flex flex-wrap items-center gap-3 sm:gap-5 w-full sm:w-auto">
              <MagneticCTA href="/services/interior-design-bhubaneswar" primary={true}>
                Explore Interior Packages
              </MagneticCTA>

              <MagneticCTA href="/contact" primary={false}>
                Book Free Consultation
              </MagneticCTA>
            </div>

            <div className="flex items-center gap-4 pt-1 sm:pt-0">
              {PERSPECTIVES.map((tab, idx) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    data-cursor-expand
                    className="flex items-center gap-2 py-2 text-left cursor-pointer transition-opacity duration-300"
                    style={{ opacity: isSelected ? 1 : 0.5, background: 'none', border: 'none' }}
                    aria-label={`Show ${tab.subtitle}`}
                    aria-pressed={isSelected}
                  >
                    <span
                      className="block h-[2px] transition-all duration-500 rounded-full"
                      style={{
                        width: isSelected ? '26px' : '12px',
                        backgroundColor: isSelected ? 'var(--gold)' : 'rgba(255,255,255,0.45)',
                      }}
                    />
                    <span className="font-sans text-[0.7rem] tracking-[0.18em] uppercase text-white/90 font-medium">
                      0{idx + 1} {tab.id === 'interior' ? 'Interior' : 'Architecture'}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Trust Strip */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1360px',
          margin: '0 auto',
          padding: '0 clamp(16px, 4.5vw, 72px)',
          marginTop: 'clamp(20px, 3vh, 36px)',
        }}
      >
        <motion.div
          custom={4}
          variants={fadeUp}
          initial={false}
          animate="visible"
          className="pt-5 border-t border-white/12 grid grid-cols-2 md:grid-cols-4 lg:flex lg:items-center lg:justify-between gap-y-4 gap-x-4"
        >
          {[
            { icon: ShieldCheck, title: '100% Turnkey', sub: 'Single-Point Accountability', color: 'var(--gold)' },
            { icon: Layers, title: 'Factory CNC Millwork', sub: 'IS 710 Marine BWP Ply', color: 'var(--terracotta)' },
            { icon: Award, title: '10-Year Warranty', sub: 'Structural & Waterproofing', color: 'var(--gold)' },
            { icon: Compass, title: '15+ Years', sub: 'Bhubaneswar Studio Practice', color: 'var(--terracotta)' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.title} className="flex items-center gap-3 min-w-0">
                <div
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: 'rgba(184, 151, 90, 0.1)',
                    border: `1px solid ${stat.color}`,
                  }}
                >
                  <Icon className="w-4 h-4" style={{ color: stat.color }} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-serif text-[0.92rem] sm:text-lg lg:text-xl text-[var(--off-white)] leading-tight">
                    {stat.title}
                  </div>
                  <div className="text-[0.62rem] sm:text-[0.72rem] text-white/62 tracking-wider uppercase mt-0.5 leading-snug">
                    {stat.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
