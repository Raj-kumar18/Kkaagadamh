import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const Drawer = ({ isOpen, onClose, product }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[var(--color-obsidian)] z-40"
            onClick={onClose}
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[var(--color-obsidian)] border-l border-[var(--color-smoke)] z-50 overflow-y-auto"
          >
             <div className="p-8">
               <button onClick={onClose} className="absolute top-8 right-8 text-[var(--color-grey-mid)] hover:text-[var(--color-white-off)] transition-colors">
                 <X size={24} />
               </button>
               {product && (
                 <div className="mt-8">
                   <span className="inline-block px-3 py-1 bg-[var(--color-copper-glow)] text-[var(--color-copper-hot)] text-xs font-mono uppercase tracking-widest rounded-full mb-4">Sample Request</span>
                   <h2 className="text-3xl font-display font-bold text-[var(--color-white-off)] mb-2">{product.name}</h2>
                   <p className="text-[var(--color-grey-mid)] mb-8 font-body">{product.description}</p>
                   
                   <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Request sent!"); onClose(); }}>
                     <div>
                       <label className="block text-xs font-mono text-[var(--color-grey-mid)] mb-2 uppercase tracking-widest">Full Name</label>
                       <input required type="text" className="w-full bg-[var(--color-carbon)] border border-[var(--color-smoke)] text-[var(--color-white-off)] p-3 rounded focus:outline-none focus:border-[var(--color-copper-hot)] font-body" />
                     </div>
                     <div>
                       <label className="block text-xs font-mono text-[var(--color-grey-mid)] mb-2 uppercase tracking-widest">Company & Address</label>
                       <input required type="text" className="w-full bg-[var(--color-carbon)] border border-[var(--color-smoke)] text-[var(--color-white-off)] p-3 rounded focus:outline-none focus:border-[var(--color-copper-hot)] font-body" />
                     </div>
                     <button type="submit" className="w-full py-4 mt-4 bg-[var(--color-copper-hot)] hover:bg-[var(--color-copper-mid)] text-[var(--color-white-off)] font-bold transition-colors rounded">
                       Dispatch Free Sample
                     </button>
                   </form>
                 </div>
               )}
             </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Drawer;
