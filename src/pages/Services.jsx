import React, { useEffect, useRef } from 'react';
import ProductGrid from '../components/ProductGrid';
import { Box, Layers, Factory } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Services = () => {
  const containerRef = useRef();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from('.srv-title', {
      y: 60,
      skewY: 5,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      stagger: 0.15
    })
    .from('.srv-desc', {
      opacity: 0,
      y: 20,
      duration: 1,
      ease: 'power2.out'
    }, "-=0.8")
    .from('.srv-card', {
      scale: 0.9,
      opacity: 0,
      y: 40,
      duration: 1,
      stagger: 0.2,
      ease: 'elastic.out(1, 0.7)'
    }, "-=0.8");
  }, { scope: containerRef });

  return (
    <main ref={containerRef} className="pt-32 bg-brand-snow text-brand-navy min-h-screen overflow-hidden">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mb-16">
          <h1 className="text-5xl md:text-7xl font-display font-extrabold text-brand-navy mb-8 leading-[1.05]">
            <div className="overflow-hidden pb-2"><div className="srv-title">Tailored Production.</div></div>
            <div className="overflow-hidden pb-2"><div className="srv-title text-brand-kraft">Zero Compromises.</div></div>
          </h1>
          <p className="srv-desc text-xl text-brand-navy/70 max-w-2xl font-body leading-relaxed">
            We adapt strictly to your packaging configurations. From custom PE coating depths to precise slit measurements for bottom rolls, Kkaagadamh delivers exactly to spec.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="srv-card group bg-brand-navy text-brand-snow p-10 rounded-3xl shadow-xl flex flex-col justify-between h-[420px] transform transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_30px_60px_rgba(11,25,44,0.3)] relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-brand-green/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
            <Box className="w-14 h-14 text-brand-green mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10" />
            <div className="relative z-10">
              <h3 className="text-3xl font-display font-bold mb-4">Bulk Hot & Cold Cups</h3>
              <p className="text-brand-snow/70 font-body leading-relaxed">140 - 300+ GSM capabilities providing absolute thermal resistance and structural integrity for scaling global chains.</p>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-brand-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
          </div>
          
          <div className="srv-card group bg-[#E2D5C4] text-brand-navy p-10 rounded-3xl shadow-xl flex flex-col justify-between h-[420px] transform transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_30px_60px_rgba(226,213,196,0.5)] relative overflow-hidden">
             <Layers className="w-14 h-14 text-brand-navy mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10" />
            <div className="relative z-10">
              <h3 className="text-3xl font-display font-bold mb-4">Custom PE & PLA Coating</h3>
              <p className="text-brand-navy/80 font-body leading-relaxed">Single or double-sided coating tailored perfectly to liquid temperature constraints and environmental regulations.</p>
            </div>
             <div className="absolute bottom-0 left-0 w-full h-1.5 bg-brand-navy transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
          </div>
          
           <div className="srv-card group bg-[#1B4242] text-brand-snow p-10 rounded-3xl shadow-xl flex flex-col justify-between h-[420px] transform transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_30px_60px_rgba(27,66,66,0.3)] relative overflow-hidden">
             <Factory className="w-14 h-14 border-brand-snow mb-6 text-[#E2D5C4] group-hover:scale-110 transition-transform duration-300 relative z-10" />
            <div className="relative z-10">
              <h3 className="text-3xl font-display font-bold mb-4">Slit Bottom Rolls</h3>
              <p className="text-brand-snow/80 font-body leading-relaxed">Rigid, high-tensile base material cut to exact millimetric definitions ensuring your factory machines never jam.</p>
            </div>
             <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#E2D5C4] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
          </div>
        </div>
      </div>
      
      {/* Reusing Product Grid for visual catalog */}
      <ProductGrid />

    </main>
  );
};

export default Services;
