import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Package, Search, Zap } from 'lucide-react';

const products = [
  {
    id: 1,
    name: '140 GSM Premium',
    subtitle: 'Standard Hot Cups',
    icon: <Package className="w-8 h-8 text-brand-green" />,
    specs: [
      { label: 'Yield', value: 'High' },
      { label: 'Stiffness', value: 'Standard' },
      { label: 'Coating', value: 'Single PE' }
    ],
    bg: 'bg-[#F2EDEA]'
  },
  {
    id: 2,
    name: '150-170 GSM',
    subtitle: 'Heavy Duty Core',
    icon: <Zap className="w-8 h-8 text-brand-navy" />,
    specs: [
      { label: 'Yield', value: 'Optimal' },
      { label: 'Stiffness', value: 'Rigid' },
      { label: 'Coating', value: 'Single/Double PE' }
    ],
    bg: 'bg-[#EAEFF2]'
  },
  {
    id: 3,
    name: 'Bottom Rolls',
    subtitle: 'High Tensile Base',
    icon: <Search className="w-8 h-8 text-brand-kraft" />,
    specs: [
      { label: 'Widths', value: 'Custom Slit' },
      { label: 'Core', value: '3" / 6"' },
      { label: 'Strength', value: 'Max Tensile' }
    ],
    bg: 'bg-[#F2F2EA]'
  }
];

const ProductCard = ({ product }) => {
  return (
    <div className="group h-96 w-full perspective-1000 cursor-pointer">
      <div className="relative w-full h-full transform-style-3d transition-transform duration-700 group-hover:rotate-y-180 rounded-2xl shadow-xl hover:shadow-2xl">
        
        {/* Front Face */}
        <div className={`absolute w-full h-full backface-hidden rounded-2xl p-8 flex flex-col justify-between ${product.bg} border border-brand-navy/5`}>
          <div className="flex justify-between items-start">
            <div className="p-4 bg-white rounded-2xl shadow-sm">
              {product.icon}
            </div>
            <div className="text-xs font-bold text-brand-navy/40 uppercase tracking-widest px-3 py-1 bg-white rounded-full">
              Grade A
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-display font-extrabold text-brand-navy mb-1">{product.name}</h3>
            <p className="text-brand-navy/60 font-medium">{product.subtitle}</p>
          </div>
        </div>

        {/* Back Face (Hover State) */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-2xl bg-brand-navy p-8 flex flex-col justify-between border border-brand-snow/10 text-brand-snow">
          <div>
            <h4 className="text-sm tracking-widest text-brand-kraft font-bold uppercase mb-6">Technical Specs</h4>
            <div className="space-y-4">
              {product.specs.map((spec, i) => (
                <div key={i} className="flex justify-between items-center border-b border-brand-snow/10 pb-2">
                  <span className="text-brand-snow/60 font-body">{spec.label}</span>
                  <span className="font-bold text-brand-snow">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
          <button className="group relative overflow-hidden w-full py-4 bg-brand-green border border-transparent text-brand-snow rounded-xl font-bold transition-all duration-500 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-xl hover:border-brand-snow/30 cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C] to-[#141414] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
            <span className="relative z-10 flex items-center justify-center gap-2">Request Sample <span className="group-hover:translate-x-1 transition-transform">→</span></span>
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductGrid = () => {
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from('.product-card', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
      },
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'back.out(1.2)'
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-32 bg-brand-snow relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm tracking-widest text-brand-green font-bold uppercase mb-4">Product Showcase</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-navy leading-tight">
              Engineered materials for rigorous demands.
            </h3>
          </div>
          <div className="mt-6 md:mt-0">
            <button className="text-brand-navy font-bold flex items-center gap-2 group">
              View Full Catalog
              <span className="w-8 h-[2px] bg-brand-kraft group-hover:w-12 transition-all duration-300"></span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
