import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FlipCard = ({ product, onDrawerOpen }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="h-[400px] w-full cursor-pointer group relative overflow-hidden rounded-xl border border-[var(--color-smoke)] bg-[var(--color-carbon)]"
      onClick={() => setIsFlipped(!isFlipped)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      
      {/* Default Front View */}
      <div className={`absolute inset-0 p-6 flex flex-col justify-between transition-opacity duration-500 z-10 bg-[var(--color-carbon)] ${isFlipped ? 'opacity-0' : 'opacity-100 group-hover:opacity-0'}`}>
        <div className="flex justify-between items-start">
          <span className="bg-[var(--color-copper-glow)] text-[var(--color-copper-hot)] text-xs px-3 py-1 font-mono uppercase tracking-widest rounded-full font-bold">{product.specs["GSM Weight"]}</span>
        </div>
        <div className="flex-grow flex items-center justify-center py-4 relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-copper-glow),_transparent_70%)] opacity-30"></div>
          <img src={product.image} alt={product.name} className="max-h-full max-w-full rounded-md object-cover opacity-90 transition-transform duration-700 group-hover:scale-110 relative z-10" />
        </div>
        <div>
          <h3 className="text-2xl font-display font-bold text-[var(--color-white-off)] mb-2">{product.name}</h3>
          <p className="text-[var(--color-grey-mid)] font-body text-sm line-clamp-1">{product.description}</p>
        </div>
      </div>

      {/* Hover Slate View (Slides up) */}
      <div className={`absolute inset-0 bg-[var(--color-obsidian)] p-6 flex flex-col justify-between text-[var(--color-white-off)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-20 ${isFlipped ? 'translate-y-0' : 'translate-y-full group-hover:translate-y-0'}`}>
        <div>
          <h4 className="text-[var(--color-phosphor)] font-mono text-sm uppercase tracking-widest mb-6 font-bold">Technical Specs</h4>
          <div className="space-y-4">
            {Object.entries(product.specs).map(([key, val], i) => (
              <div key={i} className="flex justify-between items-center border-b border-[var(--color-smoke)] pb-2 text-sm">
                <span className="text-[var(--color-grey-mid)] font-body max-w-[50%]">{key}</span>
                <span className="font-mono text-[var(--color-white-off)] text-right font-medium">{val}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2 mt-4">
          <button 
            onClick={(e) => { e.stopPropagation(); onDrawerOpen(product); }}
            className="w-full py-3 bg-[var(--color-copper-hot)] hover:bg-[var(--color-copper-mid)] text-[var(--color-white-off)] font-bold transition-colors rounded-lg text-sm shadow-md"
          >
            Request Sample
          </button>
          <button className="text-[var(--color-grey-mid)] hover:text-[var(--color-copper-hot)] text-xs underline mt-2 text-center transition-colors">
            Download Tech Sheet
          </button>
        </div>
      </div>
      
    </div>
  );
};

export default FlipCard;
