import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  // Hide on touch devices via simple CSS media query classes later
  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] hidden md:block">
      {/* Active exact dot */}
      <div 
        className="absolute w-2.5 h-2.5 bg-[var(--color-copper-hot)] rounded-full transform -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${mousePosition.x}px`, top: `${mousePosition.y}px` }}
      ></div>
      {/* Spring loaded ring */}
      <motion.div 
        className="absolute w-9 h-9 border border-[var(--color-copper-hot)] rounded-full -translate-x-1/2 -translate-y-1/2"
        animate={{ x: mousePosition.x - 18, y: mousePosition.y - 18 }}
        transition={{ type: 'spring', mass: 0.1, stiffness: 150, damping: 15 }}
      ></motion.div>
    </div>
  );
};

export default CustomCursor;
