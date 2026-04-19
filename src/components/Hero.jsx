import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Hero = () => {
  const containerRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();

    // Abstract architectural image scale and overlay entrance
    tl.to('.hero-bg', {
      scale: 1,
      duration: 3,
      ease: 'power3.out'
    })
      .to('.hero-overlay', {
        opacity: 0.75,
        duration: 1.5,
        ease: 'power2.inOut'
      }, "-=3")

      // Badge stagger
      .from('.hero-badge', {
        y: 30,
        opacity: 0,
        rotateX: -45,
        duration: 1,
        ease: 'back.out(1.5)'
      }, "-=2.5")

      // Stagger complex text reveal natively
      .from('.hero-text-line', {
        y: 100,
        opacity: 0,
        skewY: 7,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out',
      }, "-=2.2")

      // Subtitle fade
      .from('.hero-subtitle', {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
      }, "-=1.5")

      // Button magnetic pop
      .from('.hero-button-main', {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: 'elastic.out(1, 0.5)'
      }, "-=1.2")
      .from('.hero-button-sec', {
        x: -20,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
      }, "-=1");
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-brand-navy flex items-center overflow-hidden">

      {/* High-End Architectural / Factory Abstract Background */}
      <div
        className="hero-bg absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-110"
        style={{ backgroundImage: 'url("/assets/images/hero_factory_1776610786752.png")' }}
      ></div>

      {/* Elegant Gradient Overlay */}
      <div className="hero-overlay absolute inset-0 z-10 bg-gradient-to-r from-brand-navy via-brand-navy/95 to-brand-navy/40 mix-blend-multiply opacity-0"></div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-center pt-20">
        <div className="max-w-4xl">

          <div className="hero-badge inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-brand-snow/10 bg-brand-navy/40 backdrop-blur-md mb-8 shadow-2xl perspective-1000">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-green shadow-[0_0_10px_#1B4242] animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-snow border-l border-brand-snow/20 pl-3">Premium Global Supplier</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-display font-extrabold text-brand-snow leading-[1.05] tracking-tight mb-8">
            <div className="overflow-hidden pb-2"><div className="hero-text-line text-brand-kraft">Precision Built.</div></div>
            <div className="overflow-hidden pb-2"><div className="hero-text-line">Engineered Paper Cup</div></div>
            <div className="overflow-hidden pb-2"><div className="hero-text-line">Raw Materials.</div></div>
          </h1>

          <p className="hero-subtitle text-xl md:text-2xl text-brand-snow/70 max-w-2xl font-body font-light mb-12 leading-relaxed">
            Providing premium 140 GSM to 300+ GSM bottom rolls and blanks precisely crafted for modern sustainable packaging, scaled for your enterprise.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <Link to="/contact" className="hero-button-main group relative flex items-center justify-center gap-3 bg-brand-green text-brand-snow px-10 py-5 rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-[1.03] shadow-[0_20px_40px_rgba(27,66,66,0.4)]">
              <span className="relative z-10">Calculate Bulk Pricing</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 group-hover:-rotate-45 transition-transform duration-300" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
            </Link>
            <Link to="/services" className="hero-button-sec flex items-center justify-center px-10 py-5 rounded-full font-bold text-lg text-brand-snow border border-brand-snow/20 hover:bg-brand-snow hover:text-brand-navy shadow-inner backdrop-blur-sm transition-all duration-300">
              Explore Specifications
            </Link>
          </div>

        </div>
      </div>

      {/* Decorative vertical line */}
      <div className="absolute bottom-0 right-16 w-[1px] h-32 bg-gradient-to-t from-brand-snow/40 to-transparent z-20 hidden lg:block overflow-hidden">
        <div className="w-full h-full bg-brand-snow -translate-y-full animate-[slideDown_3s_ease-in-out_infinite_alternate]"></div>
      </div>
    </section>
  );
};

export default Hero;
