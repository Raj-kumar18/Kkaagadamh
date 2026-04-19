import React, { useState, useEffect } from 'react';
import { useFilterStore } from '../../store/filterStore';
import { products } from '../../data/products';
import FlipCard from '../ui/FlipCard';
import Drawer from '../ui/Drawer';
import { motion, AnimatePresence } from 'framer-motion';

const ProductShowcase = () => {
  const { activeFilter, setFilter } = useFilterStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filters = ['All', 'Cup Blanks', 'Bottom Rolls', 'PE Rolls', 'Custom'];

  const filteredProducts = activeFilter === 'All'
    ? products
    : products.filter(p => p.category === activeFilter);

  const handleDrawerOpen = (product) => {
    setSelectedProduct(product);
    setDrawerOpen(true);
  };

  return (
    <section className="py-24 bg-[var(--color-obsidian)] text-[var(--color-white-off)]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-8">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <h2 className="text-5xl md:text-6xl font-display font-bold">
            Our Product <span className="text-[var(--color-copper-hot)]">Range.</span>
          </h2>

          <div className="flex overflow-x-auto sm:flex-wrap gap-2 mt-8 md:mt-0 pb-2 sm:pb-0 -mx-6 px-6 sm:mx-0 sm:px-0 w-[calc(100%+3rem)] sm:w-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setFilter(filter)}
                className={`flex-shrink-0 px-5 py-2 rounded-full font-body font-medium transition-colors border ${activeFilter === filter ? 'bg-[var(--color-copper-hot)] border-[var(--color-copper-hot)] text-[var(--color-white-off)]' : 'bg-transparent border-[var(--color-smoke)] text-[var(--color-grey-mid)] hover:border-[var(--color-phosphor)]'}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProducts.map(product => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <FlipCard product={product} onDrawerOpen={handleDrawerOpen} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-[var(--color-charcoal)] border border-[var(--color-smoke)] rounded-full font-bold hover:bg-[var(--color-smoke)] transition-colors">
            View Complete Material Specs →
          </button>
        </div>

      </div>

      <Drawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} product={selectedProduct} />
    </section>
  );
};

export default ProductShowcase;
