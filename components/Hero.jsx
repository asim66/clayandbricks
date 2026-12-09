'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { 
  ArrowUpRight, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Compass, 
  Award
} from 'lucide-react';

/* ─────────────────────────────────────────────
   Perspective Switcher Data
───────────────────────────────────────────── */
const PERSPECTIVES = [
  {
    id: 'interior',
    label: '01 / Interior Architecture',
    subtitle: 'Living Suites & Fluted Woodwork',
    image: '/hero-luxury-interior.jpg',
    alt: 'Sunlit luxury villa living room in Bhubaneswar with double-height marble wall and fluted wood cladding by Clay and Bricks',
    tag: 'Shree Vihar · 9,500 sq ft Estate',
    spec: 'Calacatta Gold Marble & Bespoke Teak Millwork',
    link: '/projects/luxury-villa-shree-vihar',
  },
  {
    id: 'exterior',
    label: '02 / Civil & Facade Design',
    subtitle: 'Cantilevers & Laterite Stone',
    image: '/hero-luxury-facade.jpg',
    alt: 'Ultra-modern luxury private villa exterior architecture at twilight in Bhubaneswar by Clay and Bricks',
    tag: 'Patia · Private Sanctuary',
    spec: 'Structural Cantilevers, Laterite & Infinity Water',
    link: '/projects',
  },
];

/* ─────────────────────────────────────────────
   Animation Presets
───────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      delay: i * 0.12,
    },
  }),
};

/** Magnetic Luxury Action Button */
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
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mx.set((e.clientX - centerX) * 0.32);
    my.set((e.clientY - centerY) * 0.32);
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
        className="group relative inline-flex items-center justify-center gap-4 overflow-hidden transition-all duration-300 w-full sm:w-auto text-center"
        style={{
          padding: primary 
            ? 'clamp(13px, 1.8vh, 18px) clamp(20px, 3.5vw, 40px)' 
            : 'clamp(12px, 1.6vh, 17px) clamp(16px, 3vw, 32px)',
          background: primary ? 'var(--gold)' : 'rgba(26, 25, 23, 0.75)',
          backdropFilter: primary ? 'none' : 'blur(16px)',
          border: primary ? '1px solid var(--gold)' : '1px solid rgba(242, 237, 232, 0.25)',
          color: primary ? 'var(--charcoal)' : 'var(--off-white)',
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(0.76rem, 1.1vw, 0.86rem)',
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          textDecoration: 'none',
          borderRadius: '2px',
          boxShadow: primary 
            ? '0 12px 32px -8px rgba(184, 151, 90, 0.45)' 
            : '0 8px 24px -6px rgba(0, 0, 0, 0.5)',
        }}
      >
        <span className="relative z-10">{children}</span>
        <motion.span
          className="relative z-10 shrink-0"
          animate={{ x: hovered ? 4 : 0, y: hovered ? -3 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <ArrowUpRight size={17} strokeWidth={primary ? 2.4 : 1.8} />
        </motion.span>
      </Link>
    </motion.div>
  );
}

export default function Hero() {
  const [activeTab, setActiveTab] = useState('interior');
  const currentView = PERSPECTIVES.find((p) => p.id === activeTab) || PERSPECTIVES[0];

  // Subtle auto-crossfade between perspectives every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev === 'interior' ? 'exterior' : 'interior'));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      aria-label="Clay and Bricks Luxury Architectural Studio"
      className="noise-overlay relative w-full overflow-hidden flex flex-col justify-between"
      style={{
        minHeight: '100dvh',
        backgroundColor: 'var(--charcoal)',
        paddingTop: 'clamp(118px, 14.5vh, 165px)',
        paddingBottom: 'clamp(28px, 4vh, 44px)',
      }}
    >
      {/* ── Dynamic High-Res Background with Subtle Ken-Burns ── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={currentView.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: [0.25, 1, 0.35, 1] },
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

        {/* Tailored Architectural Vignette Scrim (Ultra-Clean, High Contrast, Deep Shadows) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,19,17,0.85) 0%, rgba(20,19,17,0.65) 35%, rgba(20,19,17,0.92) 85%, rgba(20,19,17,0.98) 100%)',
          }}
        />

        {/* Ambient Warm Golden Glow */}
        <div
          className="absolute inset-0 opacity-45 pointer-events-none mix-blend-soft-light"
          style={{
            background:
              'radial-gradient(circle at 75% 30%, rgba(184, 151, 90, 0.35) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* ── Main Hero Content Architecture ── */}
      <div 
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1380px',
          margin: '0 auto',
          padding: '0 clamp(16px, 4.5vw, 96px)',
        }}
        className="flex-1 flex flex-col justify-center my-auto"
      >
        <div className="max-w-4xl flex flex-col items-start">
          
          {/* Top Eyebrow: Studio Designation & Accreditation */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial={false}
            animate="visible"
            className="flex items-center gap-2.5 sm:gap-3.5 mb-4 sm:mb-6 flex-wrap"
          >
            <span className="w-6 sm:w-8 h-px bg-[var(--gold)]" />
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.68rem, 1.1vw, 0.78rem)',
                letterSpacing: 'clamp(0.14em, 0.22vw, 0.24em)',
                textTransform: 'uppercase',
                color: 'var(--gold-light)',
                fontWeight: 600,
              }}
            >
              Luxury Interior Design Studio · Bhubaneswar · Estd. 2010
            </span>
          </motion.div>

          {/* Architectural Magazine Headline */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial={false}
            animate="visible"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.15rem, 5.8vw, 6.4rem)',
              fontWeight: 300,
              lineHeight: 1.04,
              letterSpacing: '-0.025em',
              color: 'var(--off-white)',
              marginBottom: 'clamp(16px, 2.5vw, 32px)',
            }}
          >
            Luxury Interior Design{' '}
            <span className="block font-light italic text-[var(--gold)]">
              in Bhubaneswar.
            </span>
          </motion.h1>

          {/* Editorial Description */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial={false}
            animate="visible"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.95rem, 1.3vw, 1.22rem)',
              lineHeight: 1.68,
              color: 'rgba(242, 237, 232, 0.88)',
              maxWidth: '680px',
              marginBottom: 'clamp(28px, 4vw, 48px)',
              fontWeight: 400,
            }}
          >
            Odisha’s premier interior designing company and turnkey creators. Transforming apartments, duplexes, and private estates in Patia, Saheed Nagar, and Jayadev Vihar with 4K photorealistic digital twins, in-house German CNC factory millwork, and unbroken single-point accountability.
          </motion.p>

          {/* Action Group & Architectural Perspective Switcher */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial={false}
            animate="visible"
            className="flex flex-wrap items-center justify-between gap-5 sm:gap-6 w-full"
          >
            <div className="flex flex-wrap items-center gap-3 sm:gap-6">
              <MagneticCTA href="/services/interior-design-bhubaneswar" primary={true}>
                Best Interior Designing Services & Rates
              </MagneticCTA>

              <MagneticCTA href="/contact" primary={false}>
                Book Free Consultation
              </MagneticCTA>
            </div>

            {/* Subtle Minimalist Perspective Switcher */}
            <div className="flex items-center gap-4 pt-1 sm:pt-0">
              {PERSPECTIVES.map((tab, idx) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    data-cursor-expand
                    className="flex items-center gap-2 py-1 text-left cursor-pointer transition-opacity duration-300 group"
                    style={{ opacity: isSelected ? 1 : 0.45 }}
                    aria-label={`Switch to ${tab.subtitle}`}
                  >
                    <span
                      className="block h-[2px] transition-all duration-500 rounded-full"
                      style={{
                        width: isSelected ? '26px' : '12px',
                        backgroundColor: isSelected ? 'var(--gold)' : 'rgba(255,255,255,0.45)',
                      }}
                    />
                    <span className="font-sans text-[0.7rem] tracking-[0.18em] uppercase text-white/90 font-medium">
                      0{idx + 1} {tab.id === 'interior' ? 'Interior' : 'Facade'}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom Ultra-Luxury Verified Metrics Strip ── */}
      <div 
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1380px',
          margin: '0 auto',
          padding: '0 clamp(16px, 4.5vw, 96px)',
          marginTop: 'clamp(20px, 3vh, 36px)',
        }}
      >
        <motion.div
          custom={4}
          variants={fadeUp}
          initial={false}
          animate="visible"
          className="pt-5 border-t border-white/12 grid grid-cols-2 md:grid-cols-4 lg:flex lg:items-center lg:justify-between gap-y-4 gap-x-2.5 sm:gap-x-6 md:gap-x-4 lg:gap-0"
        >
          <div className="flex items-center gap-2 sm:gap-3.5 min-w-0">
            <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-[var(--gold)]/12 border border-[var(--gold)]/35 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--gold)]" />
            </div>
            <div className="min-w-0">
              <div className="font-serif text-[0.88rem] sm:text-lg lg:text-xl xl:text-2xl text-[var(--off-white)] leading-tight sm:whitespace-nowrap">
                100% Turnkey
              </div>
              <div className="text-[0.6rem] sm:text-[0.72rem] text-white/60 tracking-wider uppercase mt-0.5 leading-snug sm:whitespace-nowrap">
                Zero Subcontractor Drift
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3.5 min-w-0">
            <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-[var(--terracotta)]/12 border border-[var(--terracotta)]/35 flex items-center justify-center shrink-0">
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--terracotta)]" />
            </div>
            <div className="min-w-0">
              <div className="font-serif text-[0.88rem] sm:text-lg lg:text-xl xl:text-2xl text-[var(--off-white)] leading-tight sm:whitespace-nowrap">
                15+ Years
              </div>
              <div className="text-[0.6rem] sm:text-[0.72rem] text-white/60 tracking-wider uppercase mt-0.5 leading-snug sm:whitespace-nowrap">
                Odisha Architectural Heritage
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3.5 min-w-0">
            <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-[var(--gold)]/12 border border-[var(--gold)]/35 flex items-center justify-center shrink-0">
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--gold)]" />
            </div>
            <div className="min-w-0">
              <div className="font-serif text-[0.88rem] sm:text-lg lg:text-xl xl:text-2xl text-[var(--off-white)] leading-tight sm:whitespace-nowrap">
                10-Year Warranty
              </div>
              <div className="text-[0.6rem] sm:text-[0.72rem] text-white/60 tracking-wider uppercase mt-0.5 leading-snug sm:whitespace-nowrap">
                Structural EPC Guarantee
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3.5 min-w-0">
            <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-[var(--terracotta)]/12 border border-[var(--terracotta)]/35 flex items-center justify-center shrink-0">
              <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--terracotta)]" />
            </div>
            <div className="min-w-0">
              <div className="font-serif text-[0.88rem] sm:text-lg lg:text-xl xl:text-2xl text-[var(--off-white)] leading-tight sm:whitespace-nowrap">
                Direct Millwork
              </div>
              <div className="text-[0.6rem] sm:text-[0.72rem] text-white/60 tracking-wider uppercase mt-0.5 leading-snug sm:whitespace-nowrap">
                German CNC Precision
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
