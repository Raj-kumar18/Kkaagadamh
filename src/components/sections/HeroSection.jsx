import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─── Inline Counter Hook (no external dependency needed) ─── */
const useCounter = (target, duration = 2) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        gsap.to({ val: 0 }, {
          val: target,
          duration,
          ease: 'power2.out',
          onUpdate: function () {
            if (el) el.textContent = Math.floor(this.targets()[0].val).toLocaleString();
          },
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);
  return ref;
};

/* ─── Magnetic Button ─── */
const MagneticButton = ({ children, href = '#calculator', className = '' }) => {
  const btnRef = useRef(null);
  const handleMouseMove = (e) => {
    const rect = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
    gsap.to(btnRef.current, { x, y, duration: 0.4, ease: 'power2.out' });
  };
  const handleMouseLeave = () => {
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
  };
  return (
    <a
      ref={btnRef}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </a>
  );
};

/* ─── Animated Word Reveal ─── */
const AnimatedHeadline = ({ children, delay = 0 }) => {
  const words = children.split(' ');
  return (
    <span className="inline">
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          initial={{ opacity: 0, y: 50, rotateX: -40 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.7,
            delay: delay + i * 0.06,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ transformOrigin: '0% 50%' }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

/* ─── HERO SECTION ─── */
const HeroSection = () => {
  const m1Ref = useCounter(10, 2);
  const m2Ref = useCounter(350, 2.5);
  const m3Ref = useCounter(72, 1.5);
  const [videoError, setVideoError] = useState(false);

  const stats = [
    { refHook: m1Ref, prefix: '[', suffix: 'M+]', label: 'Blanks / Month' },
    { refHook: m2Ref, prefix: '[140–', suffix: ']', label: 'GSM Range' },
    { refHook: m3Ref, prefix: '[', suffix: 'hr]', label: 'Dispatch SLA' },
  ];

  return (
    <section
      className="relative w-full min-h-[100dvh] overflow-hidden flex flex-col bg-[var(--color-obsidian)]"
    >
      {/* ── Background Video ── */}
      {!videoError && (
        <div className="absolute inset-0 z-0">
          <video
            autoPlay muted loop playsInline
            onError={() => setVideoError(true)}
            poster="/assets/images/hero_poster.webp"
            className="w-full h-full object-cover opacity-[0.12]"
          >
            <source
              src="https://player.vimeo.com/external/498425261.sd.mp4?s=d120f2621ecbce418ca4718cd395b0fe6ed6c0dc&profile_id=164&oauth2_token_id=57447761"
              type="video/mp4"
            />
          </video>
        </div>
      )}

      {/* ── Gradient Spotlights ── */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-[15%] -left-[10%] w-[60vw] h-[60vw] rounded-full blur-[120px]"
          style={{ background: 'var(--color-copper-hot)', opacity: 0.15 }}
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-[30%] -right-[10%] w-[50vw] h-[50vw] rounded-full blur-[120px]"
          style={{ background: 'var(--color-phosphor)', opacity: 0.12 }}
        />
        {/* Vignette Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at center, transparent 20%, var(--color-obsidian) 95%)',
          }}
        />
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-center pt-20 pb-28">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">

          {/* Grid: text left, image right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* ── LEFT: Text ── */}
            <div className="flex flex-col items-start">

              {/* Eyebrow badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center gap-2 mb-6 px-4 py-2 rounded-full border text-xs font-mono uppercase tracking-widest"
                style={{
                  borderColor: 'rgba(232,101,10,0.4)',
                  background: 'rgba(232,101,10,0.08)',
                  color: '#E8650A',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: '#E8650A' }}
                />
                ISO 9001:2015 Certified Manufacturing
              </motion.div>

              {/* Headline */}
              <h1
                className="font-display font-extrabold leading-[0.92] tracking-tight mb-6 text-[var(--color-white-off)]"
                style={{
                  fontSize: 'clamp(36px, 6vw, 82px)',
                  perspective: '800px',
                }}
              >
                <AnimatedHeadline delay={0.2}>Premium Quality</AnimatedHeadline>
                <br />
                <span style={{ color: '#E8650A' }}>
                  <AnimatedHeadline delay={0.45}>Paper Cup Raw Materials.</AnimatedHeadline>
                </span>
                <br />
                <AnimatedHeadline delay={0.7}>Engineered for Scale.</AnimatedHeadline>
              </h1>

              {/* Sub-headline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="font-body leading-relaxed mb-10 max-w-lg text-[var(--color-text-secondary)]"
                style={{
                  fontSize: 'clamp(15px, 1.8vw, 18px)',
                }}
              >
                10+ Million blanks manufactured monthly. Delivering precision-engineered
                paper cup raw materials to wholesalers, café chains, and distributors
                across India and internationally.
              </motion.p>

              {/* CTA Row */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
              >
                {/* Primary CTA */}
                <MagneticButton
                  href="#calculator"
                  className="group relative overflow-hidden px-8 py-4 rounded-full font-bold text-white text-base sm:text-lg cursor-pointer transition-all duration-300 hover:shadow-[0_20px_50px_rgba(232,101,10,0.4)] hover:scale-[1.03] flex items-center justify-center gap-2 whitespace-nowrap"
                  style={{ background: 'linear-gradient(135deg, #E8650A, #C4500A)' }}
                >
                  {/* shimmer sweep */}
                  <span
                    className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
                    }}
                  />
                  <span className="relative z-10">Calculate Bulk Pricing</span>
                  <motion.span
                    className="relative z-10"
                    initial={false}
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    →
                  </motion.span>
                </MagneticButton>

                {/* Secondary CTA */}
                <MagneticButton
                  href="#factory-tour"
                  className="group relative overflow-hidden px-8 py-4 rounded-full font-bold text-base sm:text-lg cursor-pointer transition-all duration-300 hover:scale-[1.03] flex items-center justify-center gap-2 whitespace-nowrap text-[var(--color-white-off)] border border-[var(--color-border)] bg-transparent hover:bg-[var(--color-charcoal)]"
                >
                  <span>Watch Factory Tour</span>
                  <span>▶</span>
                </MagneticButton>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 0.8 }}
                className="flex flex-wrap items-center gap-4 mt-10"
              >
                {['FSC Certified', 'FSSAI Compliant', 'BIS Marked', 'Pan-India Delivery'].map(
                  (badge, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono uppercase tracking-wider px-3 py-1.5 rounded-full text-[var(--color-text-secondary)] border border-[var(--color-border)] bg-[var(--color-carbon)]"
                    >
                      {badge}
                    </span>
                  )
                )}
              </motion.div>
            </div>

            {/* ── RIGHT: Hero Image ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center w-full"
            >
              {/* Glow halos */}
              <div
                className="absolute top-1/4 right-0 w-[300px] h-[300px] lg:w-[420px] lg:h-[420px] rounded-full blur-[120px] pointer-events-none"
                style={{ background: 'rgba(232,101,10,0.18)' }}
              />
              <div
                className="absolute bottom-1/4 left-0 w-[200px] h-[200px] lg:w-[300px] lg:h-[300px] rounded-full blur-[100px] pointer-events-none"
                style={{ background: 'rgba(0,229,176,0.1)' }}
              />

              {/* Image card */}
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                className="relative z-10 rounded-2xl overflow-hidden w-full max-w-[520px] border border-[var(--color-border)]"
                style={{
                  boxShadow:
                    '0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,101,10,0.1)',
                  aspectRatio: '4/5',
                }}
              >
                <img
                  src="/assets/images/hero_factory_1776610786752.png"
                  alt="Premium Paper Cup Blanks Manufacturing"
                  className="w-full h-full object-cover"
                  loading="eager"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.style.background =
                      'linear-gradient(135deg, #141414, #1C1C1C)';
                  }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, var(--color-obsidian) 0%, transparent 70%)',
                  }}
                />

                {/* Floating spec badge */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.8, duration: 0.6 }}
                  className="absolute top-4 right-4 px-3 py-2 rounded-xl font-mono text-xs border border-[var(--color-copper-hot)]/40 text-[var(--color-copper-hot)]"
                  style={{
                    background: 'color-mix(in srgb, var(--color-carbon) 85%, transparent)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  140–350 GSM · Food-Grade PE
                </motion.div>

                {/* Floating capacity badge */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2, duration: 0.6 }}
                  className="absolute bottom-4 left-4 px-3 py-2 rounded-xl font-mono text-xs border border-[#00E5B0]/40 text-[#00E5B0]"
                  style={{
                    background: 'color-mix(in srgb, var(--color-carbon) 85%, transparent)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  ● 150,000+ kg / month capacity
                </motion.div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* ── Bottom Data Bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.7 }}
        className="absolute bottom-0 left-0 w-full z-20 border-t border-[var(--color-border)]"
        style={{
          background: 'color-mix(in srgb, var(--color-carbon) 85%, transparent)',
          backdropFilter: 'blur(16px)',
        }}
      >
        {/* Top accent line */}
        <div
          className="h-[2px] w-full"
          style={{
            background: 'linear-gradient(90deg, transparent, #E8650A, #00E5B0, transparent)',
          }}
        />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 py-3 sm:py-4">
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {stats.map(({ refHook, prefix, suffix, label }, i) => (
              <React.Fragment key={i}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-center sm:text-left">
                  <span
                    className="font-mono font-bold text-sm sm:text-base lg:text-lg"
                    style={{ color: '#E8650A' }}
                  >
                    {prefix}
                    <span ref={refHook}>0</span>
                    {suffix}
                  </span>
                  <span
                    className="font-body text-[10px] sm:text-xs lg:text-sm uppercase tracking-wider text-[var(--color-text-secondary)]"
                  >
                    {label}
                  </span>
                </div>
                {i < stats.length - 1 && (
                  <div
                    className="hidden sm:block absolute"
                    style={{
                      display: 'none',
                    }}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Scroll Indicator ── */}
      <motion.div
        className="absolute bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <span
          className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]"
        >
          Scroll to Explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-6 sm:h-8"
          style={{ background: 'linear-gradient(to bottom, var(--color-text-secondary), transparent)' }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;