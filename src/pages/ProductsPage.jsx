import React, { useState, useEffect } from 'react';
import { useFilterStore } from '../store/filterStore';
import { products } from '../data/products';
import FlipCard from '../components/ui/FlipCard';
import Drawer from '../components/ui/Drawer';
import { motion, AnimatePresence } from 'framer-motion';

const ProductsPage = () => {
  const { activeFilter, setFilter } = useFilterStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const filters = ['All', 'Cup Blanks', 'Bottom Rolls', 'PE Rolls', 'Custom'];
  
  const filteredProducts = activeFilter === 'All' 
    ? products 
    : products.filter(p => p.category === activeFilter);

  // We scroll to top consistently on route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-[100dvh] bg-[var(--color-obsidian)]">
      
      {/* Short Hero */}
      <section className="pt-32 pb-16 relative border-b border-[var(--color-smoke)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--color-copper-glow),_transparent_60%)] opacity-30"></div>
        <div className="max-w-[1440px] mx-auto px-6 md:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-extrabold text-[var(--color-white-off)] mb-6">
            The Complete <span className="text-[var(--color-copper-hot)]">Portfolio.</span>
          </h1>
          <p className="text-[var(--color-grey-mid)] text-xl font-body max-w-2xl mx-auto">
            140 - 350 GSM custom configurations. Zero compromises on leak protection or thermal resistance.
          </p>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <div className="sticky top-[60px] z-30 bg-[#0D0D0D]/90 backdrop-blur-md border-b border-[var(--color-smoke)] py-4">
         <div className="max-w-[1440px] mx-auto px-6 md:px-8 flex items-center justify-center gap-3 flex-wrap">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setFilter(filter)}
                className={`px-6 py-2.5 rounded-full font-body font-medium transition-colors border text-sm ${activeFilter === filter ? 'bg-[var(--color-copper-hot)] border-[var(--color-copper-hot)] text-[var(--color-white-off)]' : 'bg-[var(--color-carbon)] border-[var(--color-smoke)] text-[var(--color-white-off)] hover:border-[var(--color-phosphor)]'}`}
              >
                {filter}
              </button>
            ))}
         </div>
      </div>

      {/* Grid */}
      <section className="py-16">
        <div className="max-w-[1440px] mx-auto px-6 md:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProducts.map(product => (
                <motion.div 
                  layout 
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <FlipCard product={product} onDrawerOpen={(p) => { setSelectedProduct(p); setDrawerOpen(true); }} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <Drawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} product={selectedProduct} />

    </main>
  );
};

export default ProductsPage;
