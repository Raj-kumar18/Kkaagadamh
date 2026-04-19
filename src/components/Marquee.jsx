import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const MarqueeItem = ({ item }) => (
  <div className="flex items-center gap-6 mx-8 whitespace-nowrap group">
    <img src={item.image} alt={item.text} className="w-12 h-12 rounded-full border-2 border-brand-snow/20 object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-300" />
    <span className="text-3xl font-display font-bold text-brand-snow/40 uppercase tracking-wider">{item.text}</span>
    <span className="text-brand-snow/20 text-4xl ml-2">•</span>
  </div>
);

const MetricCard = ({ value, label }) => {
  return (
    <div className="flex flex-col items-center text-center p-8 bg-brand-snow rounded-2xl shadow-[0_20px_50px_rgba(11,25,44,0.05)] transform hover:-translate-y-2 transition-transform duration-300">
      <h3 className="text-5xl lg:text-6xl font-display font-extrabold text-brand-navy mb-2">{value}</h3>
      <p className="text-lg text-brand-navy/60 font-body font-medium">{label}</p>
    </div>
  );
};

const Marquee = () => {
  const containerRef = useRef();
  const marqueeRef = useRef();

  useGSAP(() => {
    // Infinite horizontal scroll
    gsap.to(marqueeRef.current, {
      xPercent: -50,
      repeat: -1,
      duration: 20,
      ease: "linear",
    });

    // Animate metrics on scroll
    gsap.from('.metric-card', {
      scrollTrigger: {
        trigger: '.metrics-container',
        start: 'top 80%',
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out'
    });
  }, { scope: containerRef });

  const clients = [
    { text: "FSC CERTIFIED", image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=100&h=100&fit=crop" },
    { text: "ISO 9001:2015", image: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?w=100&h=100&fit=crop" },
    { text: "100% FOOD GRADE", image: "https://images.unsplash.com/photo-1606859191214-25806e8e2423?w=100&h=100&fit=crop" }, 
    { text: "SUSTAINABLE", image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=100&h=100&fit=crop" }, 
    { text: "BPC COMPLIANT", image: "https://images.unsplash.com/photo-1618044733300-9472054094ee?w=100&h=100&fit=crop" }, 
    { text: "GLOBAL REACH", image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=100&h=100&fit=crop" }
  ];

  return (
    <section ref={containerRef} className="w-full bg-brand-snow overflow-hidden py-24 relative">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-brand-navy to-transparent opacity-5"></div>
      
      {/* Smooth scrolling marquee */}
      <div className="bg-brand-navy py-6 transform -rotate-2 scale-105 shadow-xl relative z-10 w-[110%] -ml-[5%]">
        <div className="flex w-[200%]" ref={marqueeRef}>
          <div className="flex items-center">
            {clients.map((client, i) => <MarqueeItem key={i} item={client} />)}
          </div>
          <div className="flex items-center">
            {clients.map((client, i) => <MarqueeItem key={`dup-${i}`} item={client} />)}
          </div>
        </div>
      </div>

      {/* Metrics Section */}
      <div className="metrics-container container mx-auto px-6 mt-32 relative z-0">
        <div className="text-center mb-16">
          <h2 className="text-sm tracking-widest text-brand-green font-bold uppercase mb-4">Scale & Reliability</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-navy max-w-3xl mx-auto leading-tight">
            Designed for high-volume enterprise production.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="metric-card"><MetricCard value="10M+" label="Blanks Manufactured Daily" /></div>
          <div className="metric-card"><MetricCard value="100%" label="Automated Quality Checks" /></div>
          <div className="metric-card"><MetricCard value="48Hrs" label="Rapid Dispatch Turnaround" /></div>
        </div>
      </div>
    </section>
  );
};

export default Marquee;
