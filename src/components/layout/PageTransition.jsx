import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const PageTransition = ({ children }) => {
  const location = useLocation();

  const curtainVariants = {
    initial: { scaleY: 0, transformOrigin: 'bottom' },
    animate: { scaleY: 0, transformOrigin: 'bottom', transition: { duration: 0.1 } }, // Only show on exit
    exit: { scaleY: 1, transformOrigin: 'top', transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] } }
  };

  const wipeInVariants = {
    initial: { scaleY: 1, transformOrigin: 'bottom' },
    animate: { scaleY: 0, transformOrigin: 'top', transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1], delay: 0.1 } }
  };

  return (
    <div className="relative w-full h-full">
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname} className="min-h-screen">
          {children}
        </motion.div>
      </AnimatePresence>
      
      {/* Wipe element for Page transitions */}
      <AnimatePresence mode="wait">
         <motion.div
            key={location.pathname + "-wipe"}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={wipeInVariants}
            className="fixed inset-0 z-[100] bg-[var(--color-copper-hot)] flex items-center justify-center pointer-events-none"
         >
         </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default PageTransition;
